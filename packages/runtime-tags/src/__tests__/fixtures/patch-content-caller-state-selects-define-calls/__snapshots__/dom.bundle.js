// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $if_content2__input_error = /*@__PURE__*/ _register("b7", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g)));
const $if_content2__setup = ($scope) => {
	$if_content2__input_error._($scope);
	$scope.b._ = $scope._;
	$Actions_content__setup($scope.b);
};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_actions = /*@__PURE__*/ _closure_get_setup("b2", 9, ($scope) => $if_content__dynamicTag($scope, $scope._._.f), ($scope) => $scope._._, "b5", 0);
const $Actions_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__input_actions);
const $Actions_content__input_show = /*@__PURE__*/ _closure_get_setup("b1", 8, ($scope) => $Actions_content__if($scope, $scope._.e ? 0 : 1), 0, "b3", 0);
const $Actions_content__setup = $Actions_content__input_show;
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Actions_content__template), /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Actions_content__walks), $if_content2__setup);
const $input_error = /*@__PURE__*/ _const(6, ($scope) => {
	$if($scope, $scope.g ? 0 : 1);
	$if_content2__input_error($scope);
});

// template.marko
const $actions_content = _content$1("a1", "<button>send</button>");
const $error = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => $input_error($scope.a, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.f ? void 0 : "bad");
}));
