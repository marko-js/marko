// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__input_editId = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_editId#1", /*@__PURE__*/ _for_selector("#text/0", "input_editId", ($scope) => $input_editing($scope["#childScope/0"], $scope["#LoopKey"] === $scope._.input_editId)));
const $for_content__setup = ($scope) => {
	$for_content__input_editId._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $for_content__m = ($scope, m) => $input_message($scope["#childScope/0"], m);
const $for_content__$params = ($scope, m) => $for_content__m($scope, m);
const $for = /*@__PURE__*/ _for_of("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $for_content__setup, $for_content__$params);
const $input_messages = ($scope, input_messages) => $for($scope, [input_messages, "id"]);
const $input = ($scope, input) => {
	$input_messages($scope, input.messages);
	$input_editId($scope, input.editId);
};
const $input_editId = /*@__PURE__*/ _const("input_editId", $for_content__input_editId);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/btn.marko
const $template$3 = "<button></button>";
const $walks$3 = " b";
const $if_content__dynamicTag$2 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_icon_content = /*@__PURE__*/ _register("__tests__/tags/btn.marko/setup/icon_content#5", /*@__PURE__*/ _if_closure("#button/0", 0, ($scope) => $if_content__dynamicTag$2($scope, $scope._.icon_content)));
const $if_content__setup$3 = $if_content__input_icon_content;
const $else_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $else_content__input_content = /*@__PURE__*/ _register("__tests__/tags/btn.marko/setup/input_content#3", /*@__PURE__*/ _if_closure("#button/0", 1, ($scope) => $else_content__dynamicTag($scope, $scope._.input_content)));
const $else_content__setup$2 = $else_content__input_content;
const $el_getter$1 = _el_resume("__tests__/tags/btn.marko/getter/$el#0", "#button/0");
const $rest__script = _script("__tests__/tags/btn.marko/effect/rest#1", ($scope) => _attrs_script($scope, "#button/0"));
const $rest = /*@__PURE__*/ _const("rest", ($scope) => {
	_attrs_partial($scope, "#button/0", $scope.rest, { "aria-label": 1 });
	$rest__script($scope);
});
const $if$2 = /*@__PURE__*/ _if("#button/0", "<!><!><!>", "b%", $if_content__setup$3, "<!><!><!>", "b%", $else_content__setup$2);
const $input_icon = ($scope, icon) => {
	$input_icon_content($scope, icon?.content);
	$if$2($scope, icon ? 0 : 1);
};
function $setup$3($scope) {
	_return($scope, $el_getter$1($scope));
}
const $input$3 = ($scope, input) => {
	$rest($scope, (({ icon, label, ...rest }) => rest)(input));
	$input_content($scope, input.content);
	$input_icon($scope, input.icon);
	_attr($scope["#button/0"], "aria-label", input.label);
};
const $input_content = /*@__PURE__*/ _const("input_content", $else_content__input_content);
const $input_icon_content = /*@__PURE__*/ _const("icon_content", $if_content__input_icon_content);
var btn_default = /*@__PURE__*/ _template("__tests__/tags/btn.marko", $template$3, " b", /*@__PURE__*/ _debug_return_setup($setup$3), $input$3);

// tags/text-area.marko
const $template$2 = "<div><label> </label><textarea></textarea><!></div>";
const $walks$2 = "E l b%l";
const $if_content2__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_error#3", "input_error/14", ($scope) => _text($scope["#text/0"], $scope._._.input_error), ($scope) => $scope._._, "__tests__/tags/text-area.marko/subscribers/input_error#10", 0);
const $if_content2__setup = $if_content2__input_error;
const $if_content__dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/1");
const $if_content__input_actions = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_actions#7", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__dynamicTag$1($scope, $scope._.input_actions)));
const $if_content__setup$2 = ($scope) => {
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
function $setup$2($scope) {
	_return($scope, $el_getter($scope));
	$setup__script$1($scope);
}
const $input_onKeyDown__script = _script_patch(_filled_id("__tests__/tags/text-area.marko/effect/input_onKeyDown#2 input_onKeyDown"), ($scope) => _on($scope["#textarea/1"], "keydown", $scope.input_onKeyDown));
const $input_onKeyDown = /*@__PURE__*/ _const("input_onKeyDown", $input_onKeyDown__script);
const $if$1 = /*@__PURE__*/ _if("#text/2", "<div class=actions><!><!></div>", "D%b%", $if_content__setup$2);
const $input_actions__OR__input_error = /*@__PURE__*/ _or_setup("__tests__/tags/text-area.marko/setup/input_actions+input_error#5", 12, ($scope) => $if$1($scope, $scope.input_actions || $scope.input_error ? 0 : 1));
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
const $input$2 = ($scope, input) => {
	$input_label($scope, input.label);
	$input_value($scope, input.value);
	$input_valueChange($scope, input.valueChange);
	$input_onKeyDown($scope, input.onKeyDown);
	$input_actions($scope, input.actions);
	$input_error($scope, input.error);
};
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$2, $walks$2, /*@__PURE__*/ _debug_return_setup($setup$2), $input$2);

// tags/message.marko
const $template$1 = "<li></li>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $else_content__input_message_text$1 = /*@__PURE__*/ _register("__tests__/tags/message.marko/setup/input_message_text#3", /*@__PURE__*/ _if_closure("#li/0", 1, ($scope) => _text($scope["#text/0"], $scope._.input_message_text)));
const $else_content__setup$1 = $else_content__input_message_text$1;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_text = /*@__PURE__*/ _register("__tests__/tags/message.marko/setup/input_text#1", /*@__PURE__*/ _if_closure("#li/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_text)));
const $if_content__setup$1 = $if_content__input_text;
const $if = /*@__PURE__*/ _if("#li/0", "<!><!><!>", "b%", $if_content__setup$1, " ", " ", $else_content__setup$1);
const $input_text = /*@__PURE__*/ _const("input_text", ($scope) => {
	$if($scope, $scope.input_text ? 0 : 1);
	$if_content__input_text($scope);
});
const $input$1 = ($scope, input) => {
	$input_text($scope, input.text);
	$input_message$1($scope, input.message);
};
const $input_message$1 = ($scope, input_message) => $input_message_text$1($scope, input_message?.text);
const $input_message_text$1 = /*@__PURE__*/ _const("input_message_text", $else_content__input_message_text$1);
var message_default = /*@__PURE__*/ _template("__tests__/tags/message.marko", $template$1, " b", 0, $input$1);

// tags/own-message.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<output> </output>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& D l`)(" b");
const $icon_content2 = _content_resume("__tests__/tags/own-message.marko/content#17", "<i>s</i>");
const $icon_content = _content_resume("__tests__/tags/own-message.marko/content#16", "<i>x</i>");
const $else_content__input_message_text = /*@__PURE__*/ _closure_get_setup("__tests__/tags/own-message.marko/subscribe/input_message_text#15", "input_message_text/12", ($scope) => _text($scope["#text/0"], $scope._._.input_message_text), ($scope) => $scope._._, "__tests__/tags/own-message.marko/subscribers/input_message_text#21", 1);
const $else_content__setup = $else_content__input_message_text;
const $if_content__$cancelButton_getter = /*@__PURE__*/ _hoist("$cancelButton", "ClosureScopes:3");
const $if_content__$submitButton_getter = /*@__PURE__*/ _hoist("$submitButton", "ClosureScopes:3");
const $actions_content__input_message_id__OR__mounted__OR__value_length = /*@__PURE__*/ _or_setup("__tests__/tags/own-message.marko/setup/input_message_id+mounted+value_length#23", 4, ($scope) => $input$3($scope["#childScope/2"], {
	type: "button",
	label: "Save",
	disabled: $scope._._._.mounted && !$scope._.value_length,
	onClick: $onClick2($scope),
	icon: attrTag({ content: $icon_content2($scope) })
}), 2);
const $actions_content__input_message_id = /*@__PURE__*/ _closure_get_setup("__tests__/tags/own-message.marko/subscribe/input_message_id#12", "input_message_id/13", ($scope) => {
	$input$3($scope["#childScope/0"], {
		type: "button",
		label: "Cancel",
		onClick: $onClick($scope),
		icon: attrTag({ content: $icon_content($scope) })
	});
	$actions_content__input_message_id__OR__mounted__OR__value_length($scope);
}, ($scope) => $scope._._._, "__tests__/tags/own-message.marko/subscribers/input_message_id#22", 0);
const $actions_content__setup = ($scope) => {
	$actions_content__input_message_id($scope);
	$actions_content__mounted($scope);
	$actions_content__value_length($scope);
	$setup$3($scope["#childScope/0"]);
	$setup$3($scope["#childScope/2"]);
	_var($scope, "#childScope/0", $actions_content__$cancelButton);
	_var($scope, "#childScope/2", $actions_content__$submitButton);
};
const $actions_content__mounted = /*@__PURE__*/ _closure_get_setup("__tests__/tags/own-message.marko/subscribe/mounted#13", "mounted/14", $actions_content__input_message_id__OR__mounted__OR__value_length, ($scope) => $scope._._._);
const $actions_content__value_length = /*@__PURE__*/ _closure_get_setup("__tests__/tags/own-message.marko/subscribe/value_length#14", "value_length/15", $actions_content__input_message_id__OR__mounted__OR__value_length);
const $actions_content__$cancelButton = _var_resume("__tests__/tags/own-message.marko/var/$cancelButton#9", /*@__PURE__*/ _const("$cancelButton", ($scope) => _debug_assert_hoist($scope.$cancelButton)));
const $actions_content__$submitButton = _var_resume("__tests__/tags/own-message.marko/var/$submitButton#10", /*@__PURE__*/ _const("$submitButton", ($scope) => _debug_assert_hoist($scope.$submitButton)));
const $actions_content = /*@__PURE__*/ _content("__tests__/tags/own-message.marko/content#11", /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$3, $template$3), /*@__PURE__*/ ((_w0, _w1) => `0${_w0}&0${_w1}&`)(" b", " b"), $actions_content__setup, 0, "ClosureScopes:3");
const $if_content__value = /*@__PURE__*/ _fill("__tests__/tags/own-message.marko/fill/value#20", /*@__PURE__*/ _fill_let("value/2", ($scope) => {
	$input_value($scope["#childScope/1"], $scope.value);
	$if_content__value_length($scope, $scope.value?.length);
}));
const $if_content__input_message_text = /*@__PURE__*/ _closure_get_setup("__tests__/tags/own-message.marko/subscribe/input_message_text#8", "input_message_text/12", ($scope) => $if_content__value($scope, $scope._._.input_message_text), ($scope) => $scope._._, "__tests__/tags/own-message.marko/subscribers/input_message_text#21", 0);
const $if_content__setup__script = _script("__tests__/tags/own-message.marko/effect#7", ($scope) => _on($scope["#form/0"], "submit", function(e) {
	e.preventDefault();
}));
const $if_content__setup = ($scope) => {
	$if_content__input_message_text($scope);
	$setup$2($scope["#childScope/1"]);
	$input_actions($scope["#childScope/1"], attrTag({ content: $actions_content($scope) }));
	$input_label($scope["#childScope/1"], "Message");
	$input_valueChange($scope["#childScope/1"], $valueChange($scope));
	$input_onKeyDown($scope["#childScope/1"], $onKeyDown($scope));
	$input_error($scope["#childScope/1"]);
	$if_content__setup__script($scope);
};
const $if_content__value_length__closure = /*@__PURE__*/ _closure($actions_content__value_length);
const $if_content__value_length = /*@__PURE__*/ _const("value_length", $if_content__value_length__closure);
const $text_content__if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<form>${_w0}</form>`)($template$2), /*@__PURE__*/ ((_w0) => ` D/${_w0}&l`)($walks$2), $if_content__setup, " ", " ", $else_content__setup);
const $text_content__input_editing = /*@__PURE__*/ _closure_get_setup("__tests__/tags/own-message.marko/subscribe/input_editing#6", "input_editing/11", ($scope) => $text_content__if($scope, $scope._.input_editing ? 0 : 1));
const $text_content__setup = $text_content__input_editing;
const $text_content = /*@__PURE__*/ _content("__tests__/tags/own-message.marko/content#5", "<!><!><!>", "b%", $text_content__setup);
const $mounted__closure = /*@__PURE__*/ _closure($actions_content__mounted);
const $mounted = /*@__PURE__*/ _fill("__tests__/tags/own-message.marko/fill/mounted#18", /*@__PURE__*/ _fill_let("mounted/9", $mounted__closure));
const $saved = _let("saved/10", ($scope) => _text($scope["#text/2"], $scope.saved));
const $setup__script = _script("__tests__/tags/own-message.marko/effect#4", ($scope) => $mounted($scope, true));
function $setup($scope) {
	$input_text($scope["#childScope/0"], attrTag({ content: $text_content($scope) }));
	$mounted($scope, false);
	$saved($scope, "no");
	$setup__script($scope);
}
const $input_message = ($scope, input_message) => {
	$input_message$1($scope["#childScope/0"], input_message);
	$input_message_text($scope, input_message?.text);
	$input_message_id($scope, input_message?.id);
};
const $input_message_id__closure = /*@__PURE__*/ _closure($actions_content__input_message_id);
const $input_message_id = /*@__PURE__*/ _const("input_message_id", ($scope) => {
	_attr($scope["#output/1"], "data-id", $scope.input_message_id);
	$input_message_id__closure($scope);
});
const $input = ($scope, input) => {
	$input_message($scope, input.message);
	$input_editing($scope, input.editing);
};
const $input_message_text__closure = /*@__PURE__*/ _closure($if_content__input_message_text, $else_content__input_message_text);
const $input_message_text = /*@__PURE__*/ _const("input_message_text", $input_message_text__closure);
const $input_editing__closure = /*@__PURE__*/ _closure($text_content__input_editing);
const $input_editing = /*@__PURE__*/ _const("input_editing", $input_editing__closure);
const $onClick2 = ($scope) => function() {
	$saved($scope._._._, "save:" + $scope._._._.input_message_id);
};
const $onClick = ($scope) => function() {
	$saved($scope._._._, "cancel:" + $scope._._._.input_message_id);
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
_resumed["__tests__/tags/own-message.marko/fn/$onClick2#3"] = $onClick2;
_resumed[_filled_id("__tests__/tags/own-message.marko/fn/$onClick#2 ^^^input_message_id")] = $onClick;
_resumed["__tests__/tags/own-message.marko/fn/$onKeyDown#1"] = $onKeyDown;
_resumed["__tests__/tags/own-message.marko/fn/$valueChange#0"] = $valueChange;
var own_message_default = /*@__PURE__*/ _template("__tests__/tags/own-message.marko", $template, $walks, $setup, $input);
