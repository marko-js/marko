// template.marko
const $open__script = _script("a0", ($scope) => _attrs_script($scope, "b"));
const $open = /*@__PURE__*/ _let(3, ($scope) => {
	_attrs_content($scope, "b", {
		id: "a",
		...$scope.d ? {
			title: "blue",
			class: "light",
			style: "color:red"
		} : { title: "red" }
	});
	$open__script($scope);
});
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.d);
}));
