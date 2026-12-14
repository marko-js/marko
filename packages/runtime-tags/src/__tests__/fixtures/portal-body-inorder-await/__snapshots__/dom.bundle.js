// template.marko
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $await_content = /*@__PURE__*/ _await_content(0, "<span class=res> </span>", "D ");
const $portal_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $portal_content__setup = ($scope) => {
	$await_content($scope);
	$portal_content__await_promise($scope, resolveAfter("loaded", 1));
};
const $if_content__portal = /*@__PURE__*/ _portal("<div class=modal><!></div>", "D%", $portal_content__setup);
const $if_content__setup = ($scope) => _portal_commit($scope, () => $if_content__portal($scope, document.body));
const $if = /*@__PURE__*/ _if(0, 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
