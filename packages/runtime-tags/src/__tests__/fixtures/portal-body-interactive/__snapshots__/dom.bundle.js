// template.marko
function $portal_cleanup($scope) {
	document.body.classList.remove("modal-open");
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $portal_content__count = /*@__PURE__*/ _closure_get(4, ($scope) => _text($scope.b, $scope._._.d), ($scope) => $scope._._, "a2");
const $portal_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$count($scope._._, +$scope._._.d + 1);
}));
const $portal_content__setup = ($scope) => {
	$portal_content__count($scope);
	$portal_content__setup__script($scope);
};
const $if_content__portal = /*@__PURE__*/ _portal("<div class=modal><button class=inc> </button></div>", "D D ", $portal_content__setup);
const $if_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_attr_class_names(document.body, "modal-open", 1);
	$if_content__portal($scope, document.body);
});
const $if = /*@__PURE__*/ _if(1, 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $count = /*@__PURE__*/ _let(3, /* @__PURE__ */ _closure($portal_content__count));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.c);
}));
