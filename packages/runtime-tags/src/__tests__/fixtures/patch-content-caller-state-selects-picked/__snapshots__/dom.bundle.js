// tags/link-button.marko
const $template = "<a></a>";
const $if_content__dynamicTag$1 = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_icon_content = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag$1($scope, $scope._.f)));
const $if_content__setup$1 = $if_content__input_icon_content;
const $else_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $else_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(0, 1, ($scope) => $else_content__dynamicTag($scope, $scope._.d)));
const $else_content__setup = $else_content__input_content;
const $rest__script = _script("b0", ($scope) => _attrs_script($scope, "a"));
const $rest = /*@__PURE__*/ _const(6, ($scope) => {
	_attrs($scope, "a", $scope.g);
	$rest__script($scope);
});
const $if$1 = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup$1, "<!><!><!>", "b%", $else_content__setup);
const $input_icon = ($scope, icon) => {
	$input_icon_content($scope, icon?.content);
	$if$1($scope, icon ? 0 : 1);
};
const $input = ($scope, input) => {
	$rest($scope, (({ icon, ...rest }) => rest)(input));
	$input_content($scope, input.content);
	$input_icon($scope, input.icon);
};
const $input_content = /*@__PURE__*/ _const(3, $else_content__input_content);
const $input_icon_content = /*@__PURE__*/ _const(5, $if_content__input_icon_content);

// tags/text-area.marko
const $if_content2__input_error = /*@__PURE__*/ _closure_get_setup("c1", 9, ($scope) => _text($scope.a, $scope._._.g), ($scope) => $scope._._, "c7", 0);
const $if_content2__setup = $if_content2__input_error;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $if_content__input_actions = /*@__PURE__*/ _register("c4", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.f)));
const $if_content__setup = ($scope) => {
	$if_content__input_actions._($scope);
	$if_content__input_error._($scope);
};
const $if_content__if = /*@__PURE__*/ _if(0, "<span> </span>", "D ", $if_content2__setup);
const $if_content__input_error = /*@__PURE__*/ _register("c5", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__if($scope, $scope._.g ? 0 : 1)));
const $input_onKeyDown__script = _script_patch(_filled_id("c0 e"), ($scope) => _on($scope.a, "keydown", $scope.e));
const $if = /*@__PURE__*/ _if(1, "<div><!><!></div>", "D%b%", $if_content__setup);
const $input_actions__OR__input_error = /*@__PURE__*/ _or_setup("c2", 7, ($scope) => $if($scope, $scope.f || $scope.g ? 0 : 1));
const $input_error__closure = /*@__PURE__*/ _closure($if_content2__input_error);
const $input_error = /*@__PURE__*/ _const(6, ($scope) => {
	$input_actions__OR__input_error($scope);
	$if_content__input_error($scope);
	$input_error__closure($scope);
});

// template.marko
const $icon_content = _content$1("a3", "<i>x</i>");
const $actions_content__input_href = /*@__PURE__*/ _closure_get_setup("a2", 6, ($scope) => $input($scope.a, {
	href: $scope._.e,
	icon: attrTag({ content: $icon_content($scope) })
}), 0, "a5", 0);
const $actions_content = _content$1("a1", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $actions_content__input_href);
const $error = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(5, ($scope) => $input_error($scope.a, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.f ? void 0 : "bad");
}));
