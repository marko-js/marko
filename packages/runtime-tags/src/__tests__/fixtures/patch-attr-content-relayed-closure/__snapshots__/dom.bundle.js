// template.marko
const $relay_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	document.body.dataset.out = JSON.stringify({
		...$scope._._.b,
		on: !$scope._._.b.on
	});
}));
