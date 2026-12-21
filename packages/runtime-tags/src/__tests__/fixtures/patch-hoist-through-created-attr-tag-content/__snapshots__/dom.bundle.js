// tags/btn.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_icon_content = /*@__PURE__*/ _register("b5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.f)));
const $if_content__setup = $if_content__input_icon_content;
const $else_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $else_content__input_content = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _if_closure(0, 1, ($scope) => $else_content__dynamicTag($scope, $scope._.d)));
const $else_content__setup = $else_content__input_content;
const $el_getter$1 = _el_resume("b0", 0);
const $rest__script = _script("b1", ($scope) => _attrs_script($scope, "a"));
const $rest = /*@__PURE__*/ _const(7, ($scope) => {
	_attrs_partial($scope, "a", $scope.h, { "aria-label": 1 });
	$rest__script($scope);
});
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup, "<!><!><!>", "b%", $else_content__setup);
const $input_icon = ($scope, icon) => {
	$input_icon_content($scope, icon?.content);
	$if($scope, icon ? 0 : 1);
};
const $input = ($scope, input) => {
	$rest($scope, (({ icon, label, ...rest }) => rest)(input));
	$input_content($scope, input.content);
	$input_icon($scope, input.icon);
	_attr($scope.a, "aria-label", input.label);
};
const $input_content = /*@__PURE__*/ _const(3, $else_content__input_content);
const $input_icon_content = /*@__PURE__*/ _const(5, $if_content__input_icon_content);

// tags/text-area.marko
const $el_getter = _hoist_resume("d0", 1);
const $input_value__OR__input_valueChange = /*@__PURE__*/ _or_setup("d4", 8, ($scope) => _attr_input_value($scope, "b", $scope.g, $scope.h));
const $input_value = /*@__PURE__*/ _const(6, $input_value__OR__input_valueChange);
const $setup__script$1 = _script("d1", ($scope) => {
	_attr_input_value_script($scope, "b");
	{
		const el = $scope.b;
		if (el.hasAttribute("autofocus")) el.focus();
	}
});
const $input_onKeyDown__script = _script_patch(_filled_id("d2 j"), ($scope) => _on($scope.b, "keydown", $scope.j));

// tags/composer.marko
const $icon_content = _content$1("c9", "<i>send</i>");
const $submitButton_getter = /*@__PURE__*/ _hoist(3, "B1");
const $actions_content__input_slug__OR__value_length__OR__mounted = /*@__PURE__*/ _or_setup("c12", 2, ($scope) => $input($scope.a, {
	type: "button",
	label: "Send",
	disabled: $scope._.i && !$scope._.h,
	onClick: $onClick($scope),
	icon: attrTag({ content: $icon_content($scope) })
}), 2);
const $actions_content__value_length = /*@__PURE__*/ _closure_get_setup("c7", 11, $actions_content__input_slug__OR__value_length__OR__mounted);
const $actions_content__mounted = /*@__PURE__*/ _closure_get_setup("c8", 12, $actions_content__input_slug__OR__value_length__OR__mounted);
const $actions_content__$submitButton = _var_resume("c4", /*@__PURE__*/ _const(3));
const $value = /*@__PURE__*/ _fill("c10", /*@__PURE__*/ _let(6, ($scope) => {
	$input_value($scope.b, $scope.g);
	$value_length($scope, $scope.g?.length);
}));
const $value_length = /*@__PURE__*/ _const(7, /* @__PURE__ */ _closure($actions_content__value_length));
const $mounted = /*@__PURE__*/ _fill("c11", /*@__PURE__*/ _let(8, /* @__PURE__ */ _closure($actions_content__mounted)));
const $sent = _let(9, ($scope) => _text($scope.c, $scope.j));
const $setup__script = _script("c3", ($scope) => {
	$mounted($scope, true);
	_on($scope.a, "submit", function(e) {
		e.preventDefault();
	});
});
const $onClick = ($scope) => function() {
	$sent($scope._, "sent:" + $scope._.f);
};
const $onKeyDown = ($scope) => function(e) {
	if (e.key === "Enter") {
		e.preventDefault();
		$submitButton_getter($scope)().click();
	}
};
const $valueChange = ($scope) => (_new_value) => $value($scope, _new_value);
_resumed.c2 = $onClick;
_resumed.c1 = $onKeyDown;
_resumed.c0 = $valueChange;
