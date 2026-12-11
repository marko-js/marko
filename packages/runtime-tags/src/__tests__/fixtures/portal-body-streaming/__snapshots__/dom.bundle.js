// template.marko
function $portal_cleanup($scope) {
	document.body.classList.remove("from-main");
}
_script("a1", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $placeholder_content2 = _content("a4", "loading main");
const $placeholder_content = _content("a0", "loading modal");
const $portal_content__count = /*@__PURE__*/ _closure_get(4, ($scope) => _text($scope.b, $scope._.d), 0, "a3");
const $portal_content__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$count($scope._, +$scope._.d + 1);
}));
const $count = /*@__PURE__*/ _let(3, /* @__PURE__ */ _closure($portal_content__count));
