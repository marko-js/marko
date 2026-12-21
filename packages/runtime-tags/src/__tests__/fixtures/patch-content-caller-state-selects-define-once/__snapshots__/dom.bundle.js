// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $if_content__input_error = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_error._($scope);
	$scope.b._ = $scope._;
	$Actions_content__setup($scope.b);
};
const $Actions_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $Actions_content__input_actions = /*@__PURE__*/ _closure_get_setup("b1", 5, ($scope) => $Actions_content__dynamicTag($scope, $scope._.d), 0, "b2", 0);
const $Actions_content__setup = $Actions_content__input_actions;
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Actions_content__template), /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Actions_content__walks), $if_content__setup);
const $input_error = /*@__PURE__*/ _const(4, ($scope) => {
	$if($scope, $scope.e ? 0 : 1);
	$if_content__input_error($scope);
});

// template.marko
const $actions_content__input_title = /*@__PURE__*/ _closure_get_setup("a2", 6, ($scope) => _text($scope.a, $scope._.e), 0, "a4", 0);
const $actions_content = _content$1("a1", "<button>send <!></button>", "Db%", $actions_content__input_title);
const $error = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => $input_error($scope.a, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.f ? void 0 : "bad");
}));
