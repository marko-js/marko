// tags/btn.marko
const $template$4 = "<button></button>";
const $walks$4 = " b";
const $setup$4 = [[], ["__tests__/tags/btn.marko/effect/rest#1"]];
_shells({
	"__tests__/tags/btn.marko": "^__tests__/tags/btn.marko !__tests__/tags/btn.marko/effect/rest#1; ;<button></button>",
	"__tests__/tags/btn.marko/shell#2": "__tests__/tags/btn.marko/shell#2;b%;<!><!><!>",
	"__tests__/tags/btn.marko/shell#4": "__tests__/tags/btn.marko/shell#4;b%;<!><!><!>"
});
var btn_default = _template("__tests__/tags/btn.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_icon = _write_if($scope0_reason, 2), $ui__input_icon = _unfilled_if($scope0_reason, 2), $fg__input_content = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $el = _el($scope0_id, "__tests__/tags/btn.marko/getter/$el#0");
	const { icon, label, ...rest } = input;
	_html(`<button${_attr("aria-label", label, $scope0_id, "#button/0", $scope0_reason, 4)}${_attrs_partial(rest, { "aria-label": 1 }, "#button/0", $scope0_id, "button", 0, $scope0_reason, 5)}>`);
	_if(() => {
		if (icon) {
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : icon.content, {}, 2, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "__tests__/tags/btn.marko/setup/icon_content#5");
			$wi__input_icon && _scope($scope2_id, { _: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id) }, "__tests__/tags/btn.marko", "3:4");
			return 0;
		} else {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/btn.marko/setup/input_content#3");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/btn.marko", "6:4");
			return 1;
		}
	}, $scope0_id, "#button/0", 1, 1, 1, 0, 0, ["__tests__/tags/btn.marko/shell#4", "__tests__/tags/btn.marko/shell#2"], $scope0_reason, 2);
	_html(`</button>${_el_mark($scope0_id, "#button/0")}`);
	const $return = $el;
	_script($scope0_id, "__tests__/tags/btn.marko/effect/rest#1");
	_filled_guard($scope0_reason, 3) && $ui__input_icon && _patch_write($scope0_id, "PatchWrite:icon_content", icon?.content, 1);
	$fg__input_content && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/btn.marko/setup/input_content#3", "input_content");
	_scope($scope0_id, {
		input_content: $wi__input_icon && ($ui__input_icon || _unfilled_if($scope0_reason, 1)) && input.content,
		icon_content: $wi__input_icon && ($ui__input_icon || _unfilled_if($scope0_reason, 3)) && icon?.content
	}, "__tests__/tags/btn.marko", 0, {
		input_content: ["input.content"],
		icon_content: ["icon.content", "1:10"],
		"EventAttributes:#button/0": ["...rest", "2:16"]
	}) || $fg__input_content && $ui__input_icon && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1));
	return $return;
});

// tags/text-area.marko
const $template$3 = "<div><label> </label><textarea></textarea><!></div>";
const $walks$3 = "E l b%l";
const $setup$3 = [[], ["__tests__/tags/text-area.marko/effect#1"]];
_shells({
	"__tests__/tags/text-area.marko": "^__tests__/tags/text-area.marko !__tests__/tags/text-area.marko/effect#1;E l b%;<div><label> </label><textarea></textarea><!></div>",
	"__tests__/tags/text-area.marko/shell#6": "__tests__/tags/text-area.marko/shell#6;D%b%;<div class=actions><!><!></div>",
	"__tests__/tags/text-area.marko/shell#9": "__tests__/tags/text-area.marko/shell#9;D ;<span> </span>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 7), $wg__input_error = _write_guard($scope0_reason, 7), $wi__input_actions__OR__input_error = _write_if($scope0_reason, 1), $ui__input_value__OR__input_valueChange = _unfilled_if($scope0_reason, 0), $ui__input_actions__OR__input_error = _unfilled_if($scope0_reason, 1), $fg__input_onKeyDown = _filled_guard($scope0_reason, 5), $ui__input_error = _unfilled_if($scope0_reason, 7), $ui__input_actions = _unfilled_if($scope0_reason, 6), $cg__input_actions = _client_guard($scope0_reason, 6), $fg__input_actions = _filled_guard($scope0_reason, 6), $fg__input_error = _filled_guard($scope0_reason, 7), $fg__input_value = _filled_guard($scope0_reason, 3), $fg__input_valueChange = _filled_guard($scope0_reason, 4), $wi__input_error = _write_if($scope0_reason, 7);
	const $scope0_id = _scope_id();
	const $el_getter = _hoist($scope0_id, "__tests__/tags/text-area.marko/getter/$el#0");
	const $input_error__closures = new Set();
	_html(`<div><label>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</label><textarea>${_attr_textarea_value($scope0_id, "#textarea/1", input.value, input.valueChange, 3, $scope0_reason, 0)}</textarea>${_el_mark($scope0_id, "#textarea/1")}`);
	_if(() => {
		if (input.actions || input.error) {
			const $scope1_id = _scope_id();
			_html("<div class=actions>");
			_if(() => {
				if (input.error) {
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 7)}</span>`);
					_unfilled_if($scope0_reason, 7) && _patch_subscribe($scope2_id, "__tests__/tags/text-area.marko/subscribe/input_error#3", $cg__input_error);
					_subscribe(_unfilled_if($scope0_reason, 7) && $input_error__closures, _scope($scope2_id, { _: $wi__input_actions__OR__input_error && _scope_with_id($scope1_id) }, "__tests__/tags/text-area.marko", "10:8"), $cg__input_error && "__tests__/tags/text-area.marko/subscribe/input_error#3", $wg__input_error);
					$wg__input_error || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "#text/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko/shell#9"], $scope0_reason, 7);
			_dynamic_tag($scope1_id, "#text/1", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 6), $scope0_reason, 6);
			_html("</div>");
			$cg__input_actions && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_actions#7");
			$cg__input_error && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_error#8");
			$wi__input_actions__OR__input_error && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "8:4");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/text-area.marko/shell#6"], $scope0_reason, 1);
	_html("</div>");
	const $return = $el_getter;
	_script($scope0_id, "__tests__/tags/text-area.marko/effect#1");
	_script($scope0_id, "__tests__/tags/text-area.marko/effect/input_onKeyDown#2", 1, $fg__input_onKeyDown);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_actions#7", "input_actions");
	$fg__input_error && $cg__input_actions && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_error#8", "input_error");
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_value+input_valueChange#4", (($fg__input_value ? " input_value" : "") + ($fg__input_valueChange ? " input_valueChange" : "")).slice(1), $scope0_reason, 0);
	(!$cg__input_actions || !$cg__input_error) && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_actions+input_error#5", (($fg__input_actions ? " input_actions" : "") + ($fg__input_error ? " input_error" : "")).slice(1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_value: _write_if($scope0_reason, 4) && $ui__input_value__OR__input_valueChange && input.value,
		input_valueChange: $ui__input_value__OR__input_valueChange && input.valueChange,
		input_onKeyDown: input.onKeyDown,
		input_actions: $wi__input_error && ($ui__input_actions__OR__input_error || $ui__input_actions) && input.actions,
		input_error: _write_if($scope0_reason, 6) && ($ui__input_actions__OR__input_error || $ui__input_error) && input.error,
		"ClosureScopes:input_error/14": $wi__input_error && $ui__input_actions__OR__input_error && $input_error__closures
	}, "__tests__/tags/text-area.marko", 0, {
		input_value: ["input.value"],
		input_valueChange: ["input.valueChange"],
		input_onKeyDown: ["input.onKeyDown"],
		input_actions: ["input.actions"],
		input_error: ["input.error"],
		"ControlledHandler:#textarea/1": ["valueChange"]
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 3)), $fg__input_valueChange && $ui__input_value__OR__input_valueChange && _patch_write($scope0_id, "PatchMarkedWrite:input_valueChange", input.valueChange, !_server_guard($scope0_reason, 4)), $fg__input_onKeyDown && _patch_write($scope0_id, "PatchMarkedWrite:input_onKeyDown", input.onKeyDown, !_server_guard($scope0_reason, 5)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 6)), $fg__input_error && $ui__input_actions && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 7)) && $cg__input_actions && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko/subscribers/input_error#10", "input_error"));
	return $return;
});

// tags/message.marko
const $template$2 = "<li></li>";
const $walks$2 = " b";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/message.marko": "__tests__/tags/message.marko; ;<li></li>",
	"__tests__/tags/message.marko/shell#0": "__tests__/tags/message.marko/shell#0;b%;<!><!><!>",
	"__tests__/tags/message.marko/shell#2": "__tests__/tags/message.marko/shell#2; ; "
});
var message_default = _template("__tests__/tags/message.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_text = _write_guard($scope0_reason, 0), $wi__input_text = _write_if($scope0_reason, 0), $ui__input_text = _unfilled_if($scope0_reason, 0), $fg__input_message_text = _filled_guard($scope0_reason, 1), $cg__input_text = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<li>");
	_if(() => {
		if (input.text) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.text, {}, 2, 0, 0, $wg__input_text, $scope0_reason, 0);
			$cg__input_text && _patch_render($scope1_id, "__tests__/tags/message.marko/setup/input_text#1");
			$wi__input_text && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/message.marko", "2:4");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(_text_mark($scope2_id, "#text/0", input.message.text, _write_guard($scope0_reason, 1), $scope0_reason, 1));
			_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "__tests__/tags/message.marko/setup/input_message_text#3");
			_scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/message.marko", "3:4");
			return 1;
		}
	}, $scope0_id, "#li/0", 1, $wg__input_text, 1, 0, 0, ["__tests__/tags/message.marko/shell#0", "__tests__/tags/message.marko/shell#2"], $scope0_reason, 0);
	_html(`</li>${_el_mark($scope0_id, "#li/0", $wg__input_text)}`);
	$fg__input_message_text && $cg__input_text && _patch_render($scope0_id, "__tests__/tags/message.marko/setup/input_message_text#3", "input_message_text");
	_scope($scope0_id, { input_message_text: $wi__input_text && ($ui__input_text || _unfilled_if($scope0_reason, 1)) && input.message?.text }, "__tests__/tags/message.marko", 0, { input_message_text: ["input.message.text"] }) || $fg__input_message_text && $ui__input_text && _patch_write($scope0_id, "PatchMarkedWrite:input_message_text", input.message?.text, !_server_guard($scope0_reason, 1));
});

// tags/own-message.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<output> </output>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}& D l`)(" b");
const $setup$1 = [
	[],
	["__tests__/tags/own-message.marko/effect#4"],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/own-message.marko/content#16": "__tests__/tags/own-message.marko/content#16",
	"__tests__/tags/own-message.marko/content#11": [[
		["__tests__/tags/own-message.marko/subscribe/mounted#13", "__tests__/tags/own-message.marko/subscribe/value_length#14"],
		[],
		["#childScope/0>", $setup$4],
		["#childScope/2>", $setup$4]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `0${_w0}&0${_w1}&`)(" b", " b")}=ClosureScopes:3;${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$4, $template$4)}`],
	"__tests__/tags/own-message.marko/content#5": "__tests__/tags/own-message.marko/content#5;b%;<!><!><!>",
	"__tests__/tags/own-message.marko": [$setup$1, `;${((_w0) => `/${_w0}& D l`)(" b")};${((_w0) => `${_w0}<output> </output>`)($template$2)}`],
	"__tests__/tags/own-message.marko/shell#19": [[
		[],
		["__tests__/tags/own-message.marko/effect#7"],
		["#childScope/1>", $setup$3]
	], `;${/*@__PURE__*/ ((_w0) => ` D/${_w0}&l`)($walks$3)};${/*@__PURE__*/ ((_w0) => `<form>${_w0}</form>`)($template$3)}`],
	"__tests__/tags/own-message.marko/shell#24": "__tests__/tags/own-message.marko/shell#24; ; "
});
var own_message_default = _template("__tests__/tags/own-message.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_message_id = _updates_from($scope0_reason, 4), $cg__input_message_id = _client_guard($scope0_reason, 4), $cg__input_message_text = _client_guard($scope0_reason, 3), $wg__input_message_text = _write_guard($scope0_reason, 3), $cg__input_editing = _client_guard($scope0_reason, 2), $wg__input_editing = _write_guard($scope0_reason, 2), $ui__input_editing = _unfilled_if($scope0_reason, 2), $wi__input_message_text = _write_if($scope0_reason, 3), $wi__input_editing = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_message_id__closures = new Set();
	const $mounted__closures = new Set();
	const $input_message_text__closures = new Set();
	const $input_editing__closures = new Set();
	_filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_message_id", input.message?.id, !_server_guard($scope0_reason, 4)) && $cg__input_editing && _patch_subscribers($scope0_id, "__tests__/tags/own-message.marko/subscribers/input_message_id#22", "input_message_id");
	let mounted = false;
	let saved = "no";
	_set_scope_reason(_updates_from($scope0_reason, 1) << 3);
	const $childScope4 = _peek_scope_id($scope0_id, "#childScope/0", 3);
	message_default({
		message: input.message,
		text: attrTag({ content: _content("__tests__/tags/own-message.marko/content#5", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_if(() => {
				if (input.editing) {
					const $scope2_id = _scope_id();
					const $actions_content__subscribers = new Set();
					const $if_content__value_length__closures = new Set();
					let value = input.message.text;
					_html("<form>");
					_set_scope_reason(130);
					const $childScope3 = _peek_scope_id($scope2_id, "#childScope/1", 2);
					text_area_default({
						label: "Message",
						value,
						valueChange: _resume_scoped((_new_value) => value = _new_value, "__tests__/tags/own-message.marko/fn/$valueChange#0", $scope2_id),
						onKeyDown: _resume_scoped(function(e) {
							if (e.key === "Enter") {
								e.preventDefault();
								(($submitButton) => $submitButton())(_hoist_read_error).click();
							} else if (e.key === "Escape") {
								e.preventDefault();
								(($cancelButton) => $cancelButton())(_hoist_read_error).click();
							}
						}, "__tests__/tags/own-message.marko/fn/$onKeyDown#1", $scope2_id),
						actions: attrTag({ content: _content("__tests__/tags/own-message.marko/content#11", () => {
							const $scope3_reason = _scope_reason();
							const $scope3_id = _scope_id(), $ui__input_message_id = _unfilled_if($scope0_reason, 4);
							_set_scope_reason($uf__input_message_id << 1 | $uf__input_message_id << 3 | $uf__input_message_id << 5 | $uf__input_message_id << 7 | $uf__input_message_id << 9 | $uf__input_message_id << 11);
							const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0, $ui__input_message_id && 1);
							let $cancelButton = btn_default({
								type: "button",
								label: "Cancel",
								onClick: _bind_resume(function() {
									saved = "cancel:" + input.message.id;
								}, "__tests__/tags/own-message.marko/fn/$onClick#2", $scope3_id),
								icon: attrTag({ content: _content_resume("__tests__/tags/own-message.marko/content#16", () => {
									_scope_reason();
									const $scope5_id = _scope_id();
									_html("<i>x</i>");
								}, $scope3_id) })
							});
							$ui__input_message_id && _var($scope3_id, "#scopeOffset/1", $childScope, "__tests__/tags/own-message.marko/var/$cancelButton#9");
							_patch_child_end();
							_set_scope_reason(8190);
							const $childScope2 = _peek_scope_id($scope3_id, "#childScope/2", 1, 1);
							let $submitButton = btn_default({
								type: "button",
								label: "Save",
								disabled: mounted && !value.length,
								onClick: _resume_scoped(function() {
									saved = "save:" + input.message.id;
								}, "__tests__/tags/own-message.marko/fn/$onClick2#3", $scope3_id),
								icon: attrTag({ content: _content_resume("__tests__/tags/own-message.marko/content#17", () => {
									_scope_reason();
									const $scope6_id = _scope_id();
									_html("<i>s</i>");
								}, $scope3_id) })
							});
							_var($scope3_id, "#scopeOffset/3", $childScope2, "__tests__/tags/own-message.marko/var/$submitButton#10");
							_patch_child_end();
							_patch_write($scope3_id, "PatchWrite:$cancelButton", $cancelButton, 1);
							_patch_write($scope3_id, "PatchWrite:$submitButton", $submitButton, 1);
							_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "__tests__/tags/own-message.marko/subscribe/input_message_id#12", $cg__input_message_id);
							!$cg__input_message_id && _patch_render($scope3_id, "__tests__/tags/own-message.marko/setup/input_message_id+mounted+value_length#23", _filled_guard($scope0_reason, 4) && "^^^input_message_id");
							_subscribe($if_content__value_length__closures, _subscribe($mounted__closures, _subscribe($ui__input_message_id && $input_message_id__closures, _subscribe($actions_content__subscribers, _scope($scope3_id, {
								$cancelButton,
								$submitButton,
								_: _scope_with_id($scope2_id),
								"#childScope/0": _existing_scope($childScope),
								"#childScope/2": _existing_scope($childScope2)
							}, "__tests__/tags/own-message.marko", "22:12", {
								$cancelButton: "23:18",
								$submitButton: "26:18"
							})), $cg__input_message_id && "__tests__/tags/own-message.marko/subscribe/input_message_id#12", 0), "__tests__/tags/own-message.marko/subscribe/mounted#13", 0), "__tests__/tags/own-message.marko/subscribe/value_length#14", 0);
							_resume_branch($scope3_id);
							_debug_assert_hoist($cancelButton);
							_debug_assert_hoist($submitButton);
						}, $scope2_id, 0) })
					});
					_patch_child_end();
					_html(`</form>${_el_mark($scope2_id, "#form/0")}`);
					_script($scope2_id, "__tests__/tags/own-message.marko/effect#7");
					$cg__input_message_text && _patch_render($scope2_id, "__tests__/tags/own-message.marko/subscribe/input_message_text#8");
					_filled_guard($scope0_reason, 3) && _patch_let($scope2_id, "__tests__/tags/own-message.marko/fill/value#20", value);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_message_text__closures, _scope($scope2_id, {
						value_length: value?.length,
						_: _scope_with_id($scope1_id),
						"ClosureScopes:3": $actions_content__subscribers,
						"ClosureScopes:value_length/15": $if_content__value_length__closures,
						"#childScope/1": _existing_scope($childScope3)
					}, "__tests__/tags/own-message.marko", "6:6", { value_length: ["value.length", "7:12"] }), $cg__input_message_text && "__tests__/tags/own-message.marko/subscribe/input_message_text#8");
					return 0;
				} else {
					const $scope4_id = _scope_id();
					_html(_text_mark($scope4_id, "#text/0", input.message.text, $wg__input_message_text * 2, $scope0_reason, 3));
					$cg__input_message_text && _patch_render($scope4_id, "__tests__/tags/own-message.marko/subscribe/input_message_text#15");
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_message_text__closures, _scope($scope4_id, {
						_: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id),
						"ClosureSignalIndex:input_message_text/12": $wi__input_message_text && 1
					}, "__tests__/tags/own-message.marko", "33:6"), $cg__input_message_text && "__tests__/tags/own-message.marko/subscribe/input_message_text#15", $wg__input_message_text);
					$wg__input_message_text || _resume_branch($scope4_id);
					return 1;
				}
			}, $scope1_id, "#text/0", 1, $wg__input_editing, 1, 0, 0, ["__tests__/tags/own-message.marko/shell#19", "__tests__/tags/own-message.marko/shell#24"], $scope0_reason, 2);
			$cg__input_editing && _patch_render($scope1_id, "__tests__/tags/own-message.marko/subscribe/input_editing#6");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_editing__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/own-message.marko", "5:4"), $cg__input_editing && "__tests__/tags/own-message.marko/subscribe/input_editing#6", $wg__input_editing);
			$wg__input_editing || _resume_branch($scope1_id);
		}, $scope0_id, 0) })
	});
	_patch_child_end();
	_html(`<output${_attr("data-id", input.message.id, $scope0_id, "#output/1", $scope0_reason, 4)}>${_text_mark($scope0_id, "#text/2", saved, 1, 0, 0)}</output>${_el_mark($scope0_id, "#output/1", _write_guard($scope0_reason, 4))}`);
	_script($scope0_id, "__tests__/tags/own-message.marko/effect#4");
	_patch_let($scope0_id, "__tests__/tags/own-message.marko/fill/mounted#18", mounted);
	_scope($scope0_id, {
		input_message_text: $wi__input_editing && ($ui__input_editing || _unfilled_if($scope0_reason, 3)) && input.message?.text,
		input_message_id: input.message?.id,
		mounted,
		"ClosureScopes:input_message_id/13": _write_if($scope0_reason, 4) && $input_message_id__closures,
		"ClosureScopes:mounted/14": $mounted__closures,
		"ClosureScopes:input_message_text/12": $wi__input_message_text && $input_message_text__closures,
		"ClosureScopes:input_editing/11": $wi__input_editing && $input_editing__closures,
		"#childScope/0": _existing_scope($childScope4)
	}, "__tests__/tags/own-message.marko", 0, {
		input_message_text: ["input.message.text"],
		input_message_id: ["input.message.id"],
		mounted: "1:6"
	}) || _filled_guard($scope0_reason, 3) && $ui__input_editing && _patch_write($scope0_id, "PatchMarkedWrite:input_message_text", input.message?.text, !_server_guard($scope0_reason, 3)) && $cg__input_editing && _patch_subscribers($scope0_id, "__tests__/tags/own-message.marko/subscribers/input_message_text#21", "input_message_text");
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_messages = _updates_from($scope0_reason, 1), $ui__input_messages = _unfilled_if($scope0_reason, 1), $fg__input_editId = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_of(input.messages, (m) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | $uf__input_messages << 3 | _updates_from($scope0_reason, 2) << 5 | $uf__input_messages << 7 | $uf__input_messages << 9);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		own_message_default({
			message: m,
			editing: m.id === input.editId
		});
		_patch_child_end();
		_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_editId#1");
		_scope($scope1_id, {
			"#LoopKey": _unfilled_if($scope0_reason, 2) && m?.id,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "1:2", { "#LoopKey": ["m.id", "1:6"] });
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#0", $scope0_reason, 1);
	$fg__input_editId && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_editId#1", "input_editId");
	_scope($scope0_id, { input_editId: _write_if($scope0_reason, 1) && ($ui__input_messages || _unfilled_if($scope0_reason, 2)) && input.editId }, "__tests__/template.marko", 0, { input_editId: ["input.editId"] }) || $fg__input_editId && $ui__input_messages && _patch_write($scope0_id, "PatchMarkedWrite:input_editId", input.editId, !_server_guard($scope0_reason, 2));
}, 1);
