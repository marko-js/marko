// tags/btn.marko
const $template$3 = "<button></button>";
const $walks$3 = " b";
const $setup$3 = [[], ["__tests__/tags/btn.marko_0_rest#7"]];
_shells({
	"__tests__/tags/btn.marko": "^__tests__/tags/btn.marko !__tests__/tags/btn.marko_0_rest#7; ;<button></button>",
	"__tests__/tags/btn.marko_1*shell": "__tests__/tags/btn.marko_1*shell;b%;<!><!><!>",
	"__tests__/tags/btn.marko_2*shell": "__tests__/tags/btn.marko_2*shell;b%;<!><!><!>"
});
var btn_default = _template("__tests__/tags/btn.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_icon = _write_if($scope0_reason, 2), $ui__input_icon = _unfilled_if($scope0_reason, 2), $fg__input_content = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $el = _el($scope0_id, "__tests__/tags/btn.marko_0_#button#0");
	const { icon, label, ...rest } = input;
	_html(`<button${_attr("aria-label", label, $scope0_id, "#button/0", $scope0_reason, 4)}${_attrs_partial(rest, { "aria-label": 1 }, "#button/0", $scope0_id, "button", 0, $scope0_reason, 5)}>`);
	_if(() => {
		if (icon) {
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : icon.content, {}, 2, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "__tests__/tags/btn.marko_2_icon_content#0:5/setup");
			$wi__input_icon && _scope($scope2_id, { _: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id) }, "__tests__/tags/btn.marko", "3:4");
			return 0;
		} else {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/btn.marko_1_input_content#0:3/setup");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/btn.marko", "6:4");
			return 1;
		}
	}, $scope0_id, "#button/0", 1, 1, 1, 0, 0, ["__tests__/tags/btn.marko_2*shell", "__tests__/tags/btn.marko_1*shell"], $scope0_reason, 2);
	_html(`</button>${_el_mark($scope0_id, "#button/0")}`);
	const $return = $el;
	_script($scope0_id, "__tests__/tags/btn.marko_0_rest#7");
	_filled_guard($scope0_reason, 3) && $ui__input_icon && _patch_write($scope0_id, "PatchWrite:icon_content", icon?.content, 1);
	$fg__input_content && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/btn.marko_1_input_content#0:3/setup", "input_content");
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
const $template$2 = "<div><label> </label><textarea></textarea><!></div>";
const $walks$2 = "E l b%l";
const $setup$2 = [[], ["__tests__/tags/text-area.marko_0"]];
_shells({
	"__tests__/tags/text-area.marko": "^__tests__/tags/text-area.marko !__tests__/tags/text-area.marko_0;E l b%;<div><label> </label><textarea></textarea><!></div>",
	"__tests__/tags/text-area.marko_1*shell": "__tests__/tags/text-area.marko_1*shell;D%b%;<div class=actions><!><!></div>",
	"__tests__/tags/text-area.marko_2*shell": "__tests__/tags/text-area.marko_2*shell;D ;<span> </span>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 7), $wg__input_error = _write_guard($scope0_reason, 7), $wi__input_actions__OR__input_error = _write_if($scope0_reason, 1), $ui__input_value__OR__input_valueChange = _unfilled_if($scope0_reason, 0), $ui__input_actions__OR__input_error = _unfilled_if($scope0_reason, 1), $fg__input_onKeyDown = _filled_guard($scope0_reason, 5), $ui__input_error = _unfilled_if($scope0_reason, 7), $ui__input_actions = _unfilled_if($scope0_reason, 6), $cg__input_actions = _client_guard($scope0_reason, 6), $fg__input_actions = _filled_guard($scope0_reason, 6), $fg__input_error = _filled_guard($scope0_reason, 7), $fg__input_value = _filled_guard($scope0_reason, 3), $fg__input_valueChange = _filled_guard($scope0_reason, 4), $wi__input_error = _write_if($scope0_reason, 7);
	const $scope0_id = _scope_id();
	const $el_getter = _hoist($scope0_id, "__tests__/tags/text-area.marko_0_#textarea#1/hoist");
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
					_unfilled_if($scope0_reason, 7) && _patch_subscribe($scope2_id, "__tests__/tags/text-area.marko_2_input_error#0:11/subscribe", $cg__input_error);
					_subscribe(_unfilled_if($scope0_reason, 7) && $input_error__closures, _scope($scope2_id, { _: $wi__input_actions__OR__input_error && _scope_with_id($scope1_id) }, "__tests__/tags/text-area.marko", "10:8"), $cg__input_error && "__tests__/tags/text-area.marko_2_input_error#0:11/subscribe", $wg__input_error);
					$wg__input_error || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "#text/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko_2*shell"], $scope0_reason, 7);
			_dynamic_tag($scope1_id, "#text/1", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 6), $scope0_reason, 6);
			_html("</div>");
			$cg__input_actions && _patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_actions#0:10/setup");
			$cg__input_error && _patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_error#0:11/setup");
			$wi__input_actions__OR__input_error && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "8:4");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/text-area.marko_1*shell"], $scope0_reason, 1);
	_html("</div>");
	const $return = $el_getter;
	_script($scope0_id, "__tests__/tags/text-area.marko_0_input_onKeyDown#9", 1, $fg__input_onKeyDown);
	_script($scope0_id, "__tests__/tags/text-area.marko_0");
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko_1_input_actions#0:10/setup", "input_actions");
	$fg__input_error && $cg__input_actions && _patch_render($scope0_id, "__tests__/tags/text-area.marko_1_input_error#0:11/setup", "input_error");
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "__tests__/tags/text-area.marko_0_input_value#6_input_valueChange#7/setup", (($fg__input_value ? " input_value" : "") + ($fg__input_valueChange ? " input_valueChange" : "")).slice(1), $scope0_reason, 0);
	(!$cg__input_actions || !$cg__input_error) && _patch_render($scope0_id, "__tests__/tags/text-area.marko_0_input_actions#10_input_error#11/setup", (($fg__input_actions ? " input_actions" : "") + ($fg__input_error ? " input_error" : "")).slice(1), $scope0_reason, 1);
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
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 3)), $fg__input_valueChange && $ui__input_value__OR__input_valueChange && _patch_write($scope0_id, "PatchMarkedWrite:input_valueChange", input.valueChange, !_server_guard($scope0_reason, 4)), $fg__input_onKeyDown && _patch_write($scope0_id, "PatchMarkedWrite:input_onKeyDown", input.onKeyDown, !_server_guard($scope0_reason, 5)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 6)), $fg__input_error && $ui__input_actions && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 7)) && $cg__input_actions && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko_0_input_error#11/subscribers", "input_error"));
	return $return;
});

// tags/composer.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<form>${_w0}</form><output> </output>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => ` D/${_w0}&lD l`)($walks$2);
const $setup$1 = [
	[],
	["__tests__/tags/composer.marko_0"],
	["#childScope/1>", $setup$2]
];
_shells({
	"__tests__/tags/composer.marko_1*content": [[
		["__tests__/tags/composer.marko_1_value_length#0:7/subscribe", "__tests__/tags/composer.marko_1_mounted#0:8/subscribe"],
		[],
		["#childScope/0>", $setup$3]
	], `;${/*@__PURE__*/ ((_w0) => `0${_w0}&`)(" b")}=ClosureScopes:1;${$template$3}`],
	"__tests__/tags/composer.marko": [$setup$1, `;${((_w0) => ` D/${_w0}&lD l`)($walks$2)};${((_w0) => `<form>${_w0}</form><output> </output>`)($template$2)}`]
});
var composer_default = _template("__tests__/tags/composer.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_slug = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $actions_content__subscribers = new Set();
	const $input_slug__closures = new Set();
	const $value_length__closures = new Set();
	const $mounted__closures = new Set();
	let value = "hi";
	let mounted = false;
	let sent = "no";
	_html("<form>");
	_set_scope_reason(130);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	text_area_default({
		label: "Message",
		value,
		valueChange: _resume_scoped((_new_value) => value = _new_value, "__tests__/tags/composer.marko_0/valueChange", $scope0_id),
		onKeyDown: _resume_scoped(function(e) {
			if (e.key === "Enter") {
				e.preventDefault();
				(($submitButton) => $submitButton())(_hoist_read_error).click();
			}
		}, "__tests__/tags/composer.marko_0/onKeyDown", $scope0_id),
		actions: attrTag({ content: _content("__tests__/tags/composer.marko_1*content", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_set_scope_reason(8190);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0, 1);
			let $submitButton = btn_default({
				type: "button",
				label: "Send",
				disabled: mounted && !value.length,
				onClick: _resume_scoped(function() {
					sent = "sent:" + input.slug;
				}, "__tests__/tags/composer.marko_1/onClick", $scope1_id),
				icon: attrTag({ content: _content_resume("__tests__/tags/composer.marko_2*content", () => {
					_scope_reason();
					const $scope2_id = _scope_id();
					_html("<i>send</i>");
				}, $scope1_id) })
			});
			_var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/tags/composer.marko_1_$submitButton#3/var");
			_patch_child_end();
			_patch_write($scope1_id, "PatchWrite:$submitButton", $submitButton, 1);
			_unfilled_if($scope0_reason, 0) && $cg__input_slug && _patch_subscribe($scope1_id, "__tests__/tags/composer.marko_1_input_slug#0:5/subscribe");
			_patch_render($scope1_id, "__tests__/tags/composer.marko_1_input_slug#0:5_value_length#0:7_mounted#0:8/setup", _filled_guard($scope0_reason, 0) && "^input_slug");
			_subscribe($mounted__closures, _subscribe($value_length__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_slug__closures, _subscribe($actions_content__subscribers, _scope($scope1_id, {
				$submitButton,
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/tags/composer.marko", "16:6", { $submitButton: "17:12" })), $cg__input_slug && "__tests__/tags/composer.marko_1_input_slug#0:5/subscribe", 0), "__tests__/tags/composer.marko_1_value_length#0:7/subscribe", 0), "__tests__/tags/composer.marko_1_mounted#0:8/subscribe", 0);
			_resume_branch($scope1_id);
			_debug_assert_hoist($submitButton);
		}, $scope0_id, 0) })
	});
	_patch_child_end();
	_html(`</form>${_el_mark($scope0_id, "#form/0")}<output>${_text_mark($scope0_id, "#text/2", sent, 1, 0, 0)}</output>`);
	_script($scope0_id, "__tests__/tags/composer.marko_0");
	_patch_let($scope0_id, "__tests__/tags/composer.marko_0_value#6/fill", value);
	_patch_let($scope0_id, "__tests__/tags/composer.marko_0_mounted#8/fill", mounted);
	_scope($scope0_id, {
		input_slug: input.slug,
		value_length: value?.length,
		mounted,
		"ClosureScopes:1": $actions_content__subscribers,
		"ClosureScopes:input_slug/10": _write_if($scope0_reason, 0) && $input_slug__closures,
		"ClosureScopes:value_length/11": $value_length__closures,
		"ClosureScopes:mounted/12": $mounted__closures,
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/tags/composer.marko", 0, {
		input_slug: ["input.slug"],
		value_length: ["value.length", "1:6"],
		mounted: "2:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_slug", input.slug, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_slug = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			composer_default({ slug: input.slug });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_slug#0:4/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	$fg__input_slug && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_slug#0:4/setup", "input_slug");
	_scope($scope0_id, { input_slug: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.slug }, "__tests__/template.marko", 0, { input_slug: ["input.slug"] }) || $fg__input_slug && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_slug", input.slug, !_server_guard($scope0_reason, 1));
}, 1);
