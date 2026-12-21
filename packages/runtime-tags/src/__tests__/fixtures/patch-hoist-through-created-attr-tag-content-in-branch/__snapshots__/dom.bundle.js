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
const $el_getter = _hoist_resume("e0", 1);
const $input_value__OR__input_valueChange = /*@__PURE__*/ _or_setup("e4", 8, ($scope) => _attr_input_value($scope, "b", $scope.g, $scope.h));
const $input_value = /*@__PURE__*/ _const(6, $input_value__OR__input_valueChange);
const $setup__script$1 = _script("e1", ($scope) => {
	_attr_input_value_script($scope, "b");
	{
		const el = $scope.b;
		if (el.hasAttribute("autofocus")) el.focus();
	}
});
const $input_onKeyDown__script = _script_patch(_filled_id("e2 j"), ($scope) => _on($scope.b, "keydown", $scope.j));

// tags/own-message.marko
const $icon_content2 = _content$1("d17", "<i>s</i>");
const $icon_content = _content$1("d16", "<i>x</i>");
const $if_content__$cancelButton_getter = /*@__PURE__*/ _hoist(5, "B3");
const $if_content__$submitButton_getter = /*@__PURE__*/ _hoist(6, "B3");
const $actions_content__input_message_id__OR__mounted__OR__value_length = /*@__PURE__*/ _or_setup("d23", 4, ($scope) => $input($scope.c, {
	type: "button",
	label: "Save",
	disabled: $scope._._._.j && !$scope._.d,
	onClick: $onClick2($scope),
	icon: attrTag({ content: $icon_content2($scope) })
}), 2);
const $actions_content__mounted = /*@__PURE__*/ _closure_get_setup("d13", 14, $actions_content__input_message_id__OR__mounted__OR__value_length, ($scope) => $scope._._._);
const $actions_content__value_length = /*@__PURE__*/ _closure_get_setup("d14", 15, $actions_content__input_message_id__OR__mounted__OR__value_length);
const $actions_content__$cancelButton = _var_resume("d9", /*@__PURE__*/ _const(5));
const $actions_content__$submitButton = _var_resume("d10", /*@__PURE__*/ _const(6));
const $if_content__value = /*@__PURE__*/ _fill("d20", /*@__PURE__*/ _let(2, ($scope) => {
	$input_value($scope.b, $scope.c);
	$if_content__value_length($scope, $scope.c?.length);
}));
const $if_content__setup__script = _script("d7", ($scope) => _on($scope.a, "submit", function(e) {
	e.preventDefault();
}));
const $if_content__value_length = /*@__PURE__*/ _const(3, /* @__PURE__ */ _closure($actions_content__value_length));
const $mounted = /*@__PURE__*/ _fill("d18", /*@__PURE__*/ _let(9, /* @__PURE__ */ _closure($actions_content__mounted)));
const $saved = _let(10, ($scope) => _text($scope.c, $scope.k));
const $setup__script = _script("d4", ($scope) => $mounted($scope, true));
const $onClick2 = ($scope) => function() {
	$saved($scope._._._, "save:" + $scope._._._.i);
};
const $onClick = ($scope) => function() {
	$saved($scope._._._, "cancel:" + $scope._._._.i);
};
const $onKeyDown = ($scope) => function(e) {
	if (e.key === "Enter") {
		e.preventDefault();
		$if_content__$submitButton_getter($scope)().click();
	} else if (e.key === "Escape") {
		e.preventDefault();
		$if_content__$cancelButton_getter($scope)().click();
	}
};
const $valueChange = ($scope) => (_new_value) => $if_content__value($scope, _new_value);
_resumed.d3 = $onClick2;
_resumed[_filled_id("d2 ^^^i")] = $onClick;
_resumed.d1 = $onKeyDown;
_resumed.d0 = $valueChange;
