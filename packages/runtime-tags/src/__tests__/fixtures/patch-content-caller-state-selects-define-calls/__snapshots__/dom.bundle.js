// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $if_content2__input_error = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g), "b6");
const $if_content2__setup = ($scope) => {
	$if_content2__input_error._($scope);
	$scope.b._ = $scope._;
	$Actions_content__setup($scope.b);
};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_actions = /*@__PURE__*/ _closure_get(9, ($scope) => $if_content__dynamicTag($scope, $scope._._.f), "b0", ($scope) => $scope._._, "b8", 0);
const $Actions_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__input_actions);
const $Actions_content__input_show = /*@__PURE__*/ _closure_get(8, ($scope) => $Actions_content__if($scope, $scope._.e ? 0 : 1), "b5", 0, "b7", 0);
const $Actions_content__setup = $Actions_content__input_show;
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Actions_content__template), /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Actions_content__walks), $if_content2__setup);
const $input_error = /*@__PURE__*/ _const(6, ($scope) => {
	$if($scope, $scope.g ? 0 : 1);
	$if_content2__input_error($scope);
});

// template.marko
const $actions_content = _content$1("a0", "<button>send</button>");
const $error = /*@__PURE__*/ _fill_let("a2", 5, ($scope) => $input_error($scope.a, $scope.f));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.f ? void 0 : "bad");
}));
