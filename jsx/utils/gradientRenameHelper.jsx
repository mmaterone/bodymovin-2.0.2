/*jslint vars: true , plusplus: true, devel: true, nomen: true, regexp: true, indent: 4, maxerr: 50 */
/*global CompItem, PropertyType, $*/

$.__bodymovin.bm_gradientRenameHelper = (function () {
    'use strict';
    var ob = {};

    function renameGradientsInComp(comp) {
        if (!comp || !(comp instanceof CompItem)) {
            return;
        }

        var allGradients = [];
        var processedComps = [];
        allGradients = getGradientsFromCompRecursive(comp, allGradients, processedComps);

        var usedNames = [];
        var i, len = allGradients.length;
        for (i = 0; i < len; i += 1) {
            var randomValue = randomNaming(usedNames);
            usedNames.push(randomValue);
            allGradients[i].name = 'Gradient_' + randomValue;
        }
    }

    function getGradientsFromCompRecursive(comp, gradients, processedComps) {
        if (!comp || !(comp instanceof CompItem)) {
            return gradients;
        }

        var i, len = processedComps.length;
        for (i = 0; i < len; i += 1) {
            if (processedComps[i] === comp) {
                return gradients;
            }
        }

        processedComps.push(comp);

        var layerIndex, layerLen = comp.numLayers;
        for (layerIndex = 1; layerIndex <= layerLen; layerIndex += 1) {
            var layer = comp.layer(layerIndex);
            gradients = findGradientProperties(layer, gradients);

            if (layer.source && layer.source instanceof CompItem) {
                gradients = getGradientsFromCompRecursive(layer.source, gradients, processedComps);
            }
        }

        return gradients;
    }

    function findGradientProperties(propGroup, gradients) {
        if (!propGroup) {
            return gradients;
        }

        var propIter, numProps = propGroup.numProperties;
        for (propIter = 1; propIter <= numProps; propIter += 1) {
            var currentProperty = propGroup.property(propIter);

            if (currentProperty.matchName === 'ADBE Vector Graphic - G-Fill'
                    || currentProperty.matchName === 'ADBE Vector Graphic - G-Stroke') {
                gradients.push(currentProperty);
            }

            if (currentProperty.propertyType === PropertyType.INDEXED_GROUP
                    || currentProperty.propertyType === PropertyType.NAMED_GROUP) {
                findGradientProperties(currentProperty, gradients);
            }
        }

        return gradients;
    }

    function randomNaming(usedNames) {
        var text = '';
        var possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var i;

        for (i = 0; i < 10; i += 1) {
            text += possible.charAt(Math.floor(Math.random() * possible.length));
        }

        if (indexOf(usedNames, text) === -1) {
            return text;
        }

        return randomNaming(usedNames);
    }

    function indexOf(arr, val) {
        var i, len = arr.length;
        for (i = 0; i < len; i += 1) {
            if (arr[i] === val) {
                return i;
            }
        }

        return -1;
    }

    ob.renameGradientsInComp = renameGradientsInComp;

    return ob;
}());
