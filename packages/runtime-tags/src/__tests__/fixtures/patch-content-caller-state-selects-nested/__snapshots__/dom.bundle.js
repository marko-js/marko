// tags/icon.marko
const $template$1 = "<i> </i>";
const $walks = " D l";
const $on = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c ? "+" : "-")));
const $setup__script$1 = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$on($scope, !$scope.c);
}));
function $setup($scope) {
	$on($scope, false);
	$setup__script$1($scope);
}

// tags/icon-button.marko
const $template = "<button><!></button>";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_icon = $dynamicTag;

// tags/text-area.marko
const $if_content2__input_error = /*@__PURE__*/ _closure_get_setup("d1", 9, ($scope) => _text($scope.a, $scope._._.g), ($scope) => $scope._._, "d7", 0);
const $if_content2__setup = $if_content2__input_error;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $if_content__input_actions = /*@__PURE__*/ _register("d4", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.f)));
const $if_content__setup = ($scope) => {
	$if_content__input_actions._($scope);
	$if_content__input_error._($scope);
};
const $if_content__if = /*@__PURE__*/ _if(0, "<span> </span>", "D ", $if_content2__setup);
const $if_content__input_error = /*@__PURE__*/ _register("d5", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__if($scope, $scope._.g ? 0 : 1)));
const $input_onKeyDown__script = _script_patch(_filled_id("d0 e"), ($scope) => _on($scope.a, "keydown", $scope.e));
const $if = /*@__PURE__*/ _if(1, "<div><!><!></div>", "D%b%", $if_content__setup);
const $input_actions__OR__input_error = /*@__PURE__*/ _or_setup("d2", 7, ($scope) => $if($scope, $scope.f || $scope.g ? 0 : 1));
const $input_error__closure = /*@__PURE__*/ _closure($if_content2__input_error);
const $input_error = /*@__PURE__*/ _const(6, ($scope) => {
	$input_actions__OR__input_error($scope);
	$if_content__input_error($scope);
	$input_error__closure($scope);
});

// template.marko
const $icon_content__setup = ($scope) => $setup($scope.a);
const $icon_content = /*@__PURE__*/ _content$1("a2", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $icon_content__setup);
const $actions_content__setup = ($scope) => $input_icon($scope.a, attrTag({ content: $icon_content($scope) }));
const $actions_content = _content$1("a1", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $actions_content__setup);
const $error = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, ($scope) => $input_error($scope.a, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.g ? void 0 : "bad");
}));
