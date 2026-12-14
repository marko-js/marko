// template.marko
const $Body_content__setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	document.body.dataset.out = JSON.stringify({
		...$scope._.b,
		on: !$scope._.b.on
	});
}));
const $B_content__setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	document.body.dataset.out = JSON.stringify({
		keys: Object.keys($scope._.b),
		b: 1
	});
}));
const $A_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	document.body.dataset.out = JSON.stringify({
		keys: Object.keys($scope._.b),
		a: 1
	});
}));
