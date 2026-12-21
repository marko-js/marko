// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_slug = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_slug#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_slug$1($scope["#childScope/0"], $scope._.input_slug)));
const $if_content__setup = ($scope) => {
	$if_content__input_slug._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_slug($scope, input.slug);
};
const $input_slug = /*@__PURE__*/ _const("input_slug", $if_content__input_slug);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/btn.marko
const $template$2 = "<button></button>";
const $walks$2 = " b";
const $if_content__dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_icon_content = /*@__PURE__*/ _register("__tests__/tags/btn.marko/setup/icon_content#5", /*@__PURE__*/ _if_closure("#button/0", 0, ($scope) => $if_content__dynamicTag$1($scope, $scope._.icon_content)));
const $if_content__setup$1 = $if_content__input_icon_content;
const $else_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $else_content__input_content = /*@__PURE__*/ _register("__tests__/tags/btn.marko/setup/input_content#3", /*@__PURE__*/ _if_closure("#button/0", 1, ($scope) => $else_content__dynamicTag($scope, $scope._.input_content)));
const $else_content__setup = $else_content__input_content;
const $el_getter$1 = _el_resume("__tests__/tags/btn.marko/getter/$el#0", "#button/0");
const $rest__script = _script("__tests__/tags/btn.marko/effect/rest#1", ($scope) => _attrs_script($scope, "#button/0"));
const $rest = /*@__PURE__*/ _const("rest", ($scope) => {
	_attrs_partial($scope, "#button/0", $scope.rest, { "aria-label": 1 });
	$rest__script($scope);
});
const $if$1 = /*@__PURE__*/ _if("#button/0", "<!><!><!>", "b%", $if_content__setup$1, "<!><!><!>", "b%", $else_content__setup);
const $input_icon = ($scope, icon) => {
	$input_icon_content($scope, icon?.content);
	$if$1($scope, icon ? 0 : 1);
};
function $setup$2($scope) {
	_return($scope, $el_getter$1($scope));
}
const $input$2 = ($scope, input) => {
	$rest($scope, (({ icon, label, ...rest }) => rest)(input));
	$input_content($scope, input.content);
	$input_icon($scope, input.icon);
	_attr($scope["#button/0"], "aria-label", input.label);
};
const $input_content = /*@__PURE__*/ _const("input_content", $else_content__input_content);
const $input_icon_content = /*@__PURE__*/ _const("icon_content", $if_content__input_icon_content);
var btn_default = /*@__PURE__*/ _template("__tests__/tags/btn.marko", $template$2, " b", /*@__PURE__*/ _debug_return_setup($setup$2), $input$2);

// tags/text-area.marko
const $template$1 = "<div><label> </label><textarea></textarea><!></div>";
const $walks$1 = "E l b%l";
const $if_content2__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_error#3", "input_error/14", ($scope) => _text($scope["#text/0"], $scope._._.input_error), ($scope) => $scope._._, "__tests__/tags/text-area.marko/subscribers/input_error#10", 0);
const $if_content2__setup = $if_content2__input_error;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $if_content__input_actions = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_actions#7", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_actions)));
const $if_content__setup = ($scope) => {
	$if_content__input_actions._($scope);
	$if_content__input_error._($scope);
};
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content2__setup);
const $if_content__input_error = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_error#8", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__if($scope, $scope._.input_error ? 0 : 1)));
const $el_getter = _hoist_resume("__tests__/tags/text-area.marko/getter/$el#0", "#textarea/1");
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input_value__OR__input_valueChange = /*@__PURE__*/ _or_setup("__tests__/tags/text-area.marko/setup/input_value+input_valueChange#4", 8, ($scope) => _attr_textarea_value($scope, "#textarea/1", $scope.input_value, $scope.input_valueChange));
const $input_value = /*@__PURE__*/ _const("input_value", $input_value__OR__input_valueChange);
const $input_valueChange = /*@__PURE__*/ _const("input_valueChange", $input_value__OR__input_valueChange);
const $setup__script$1 = _script("__tests__/tags/text-area.marko/effect#1", ($scope) => {
	_attr_textarea_value_script($scope, "#textarea/1");
	{
		const el = _debug_el_read($scope["#textarea/1"]);
		if (el.hasAttribute("autofocus")) el.focus();
	}
});
function $setup$1($scope) {
	_return($scope, $el_getter($scope));
	$setup__script$1($scope);
}
const $input_onKeyDown__script = _script_patch(_filled_id("__tests__/tags/text-area.marko/effect/input_onKeyDown#2 input_onKeyDown"), ($scope) => _on($scope["#textarea/1"], "keydown", $scope.input_onKeyDown));
const $input_onKeyDown = /*@__PURE__*/ _const("input_onKeyDown", $input_onKeyDown__script);
const $if = /*@__PURE__*/ _if("#text/2", "<div class=actions><!><!></div>", "D%b%", $if_content__setup);
const $input_actions__OR__input_error = /*@__PURE__*/ _or_setup("__tests__/tags/text-area.marko/setup/input_actions+input_error#5", 12, ($scope) => $if($scope, $scope.input_actions || $scope.input_error ? 0 : 1));
const $input_actions = /*@__PURE__*/ _const("input_actions", ($scope) => {
	$input_actions__OR__input_error($scope);
	$if_content__input_actions($scope);
});
const $input_error__closure = /*@__PURE__*/ _closure($if_content2__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", ($scope) => {
	$input_actions__OR__input_error($scope);
	$if_content__input_error($scope);
	$input_error__closure($scope);
});
const $input$1 = ($scope, input) => {
	$input_label($scope, input.label);
	$input_value($scope, input.value);
	$input_valueChange($scope, input.valueChange);
	$input_onKeyDown($scope, input.onKeyDown);
	$input_actions($scope, input.actions);
	$input_error($scope, input.error);
};
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1), $input$1);

// tags/composer.marko
const $template = /*@__PURE__*/ ((_w0) => `<form>${_w0}</form><output> </output>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D/${_w0}&lD l`)($walks$1);
const $icon_content = _content_resume("__tests__/tags/composer.marko/content#9", "<i>send</i>");
const $submitButton_getter = /*@__PURE__*/ _hoist("$submitButton", "ClosureScopes:1");
const $actions_content__input_slug__OR__value_length__OR__mounted = /*@__PURE__*/ _or_setup("__tests__/tags/composer.marko/setup/input_slug+value_length+mounted#12", 2, ($scope) => $input$2($scope["#childScope/0"], {
	type: "button",
	label: "Send",
	disabled: $scope._.mounted && !$scope._.value_length,
	onClick: $onClick($scope),
	icon: attrTag({ content: $icon_content($scope) })
}), 2);
const $actions_content__input_slug = /*@__PURE__*/ _closure_get_setup("__tests__/tags/composer.marko/subscribe/input_slug#6", "input_slug/10", $actions_content__input_slug__OR__value_length__OR__mounted);
const $actions_content__setup = ($scope) => {
	$actions_content__input_slug($scope);
	$actions_content__value_length($scope);
	$actions_content__mounted($scope);
	$setup$2($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $actions_content__$submitButton);
};
const $actions_content__value_length = /*@__PURE__*/ _closure_get_setup("__tests__/tags/composer.marko/subscribe/value_length#7", "value_length/11", $actions_content__input_slug__OR__value_length__OR__mounted);
const $actions_content__mounted = /*@__PURE__*/ _closure_get_setup("__tests__/tags/composer.marko/subscribe/mounted#8", "mounted/12", $actions_content__input_slug__OR__value_length__OR__mounted);
const $actions_content__$submitButton = _var_resume("__tests__/tags/composer.marko/var/$submitButton#4", /*@__PURE__*/ _const("$submitButton", ($scope) => _debug_assert_hoist($scope.$submitButton)));
const $actions_content = /*@__PURE__*/ _content("__tests__/tags/composer.marko/content#5", $template$2, /*@__PURE__*/ ((_w0) => `0${_w0}&`)(" b"), $actions_content__setup, 0, "ClosureScopes:1");
const $value = /*@__PURE__*/ _fill("__tests__/tags/composer.marko/fill/value#10", /*@__PURE__*/ _fill_let("value/6", ($scope) => {
	$input_value($scope["#childScope/1"], $scope.value);
	$value_length($scope, $scope.value?.length);
}));
const $value_length__closure = /*@__PURE__*/ _closure($actions_content__value_length);
const $value_length = /*@__PURE__*/ _const("value_length", $value_length__closure);
const $mounted__closure = /*@__PURE__*/ _closure($actions_content__mounted);
const $mounted = /*@__PURE__*/ _fill("__tests__/tags/composer.marko/fill/mounted#11", /*@__PURE__*/ _fill_let("mounted/8", $mounted__closure));
const $sent = _let("sent/9", ($scope) => _text($scope["#text/2"], $scope.sent));
const $setup__script = _script("__tests__/tags/composer.marko/effect#3", ($scope) => {
	$mounted($scope, true);
	_on($scope["#form/0"], "submit", function(e) {
		e.preventDefault();
	});
});
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input_actions($scope["#childScope/1"], attrTag({ content: $actions_content($scope) }));
	$input_label($scope["#childScope/1"], "Message");
	$input_valueChange($scope["#childScope/1"], $valueChange($scope));
	$input_onKeyDown($scope["#childScope/1"], $onKeyDown($scope));
	$input_error($scope["#childScope/1"]);
	$value($scope, "hi");
	$mounted($scope, false);
	$sent($scope, "no");
	$setup__script($scope);
}
const $input = ($scope, input) => $input_slug($scope, input.slug);
const $input_slug__closure = /*@__PURE__*/ _closure($actions_content__input_slug);
const $input_slug = /*@__PURE__*/ _const("input_slug", $input_slug__closure);
const $onClick = ($scope) => function() {
	$sent($scope._, "sent:" + $scope._.input_slug);
};
const $onKeyDown = ($scope) => function(e) {
	if (e.key === "Enter") {
		e.preventDefault();
		$submitButton_getter($scope)().click();
	}
};
const $valueChange = ($scope) => (_new_value) => $value($scope, _new_value);
_resumed["__tests__/tags/composer.marko/fn/$onClick#2"] = $onClick;
_resumed["__tests__/tags/composer.marko/fn/$onKeyDown#1"] = $onKeyDown;
_resumed["__tests__/tags/composer.marko/fn/$valueChange#0"] = $valueChange;
var composer_default = /*@__PURE__*/ _template("__tests__/tags/composer.marko", $template, $walks, $setup, $input);
