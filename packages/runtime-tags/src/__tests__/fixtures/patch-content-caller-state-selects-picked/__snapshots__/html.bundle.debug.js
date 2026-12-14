// tags/link-button.marko
const $template$2 = "<a></a>";
const $walks$2 = " b";
const $setup$2 = [[], ["__tests__/tags/link-button.marko_0_rest#6"]];
_shells({
	"__tests__/tags/link-button.marko": "__tests__/tags/link-button.marko !__tests__/tags/link-button.marko_0_rest#6; ;<a></a>",
	"__tests__/tags/link-button.marko_1*shell": "__tests__/tags/link-button.marko_1*shell;b%;<!><!><!>",
	"__tests__/tags/link-button.marko_2*shell": "__tests__/tags/link-button.marko_2*shell;b%;<!><!><!>"
});
var link_button_default = _template("__tests__/tags/link-button.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_icon = _write_if($scope0_reason, 2), $ui__input_icon = _unfilled_if($scope0_reason, 2), $fg__input_content = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const { icon, ...rest } = input;
	_html(`<a${_attrs(rest, "#a/0", $scope0_id, "a", 0, $scope0_reason, 4)}>`);
	_if(() => {
		if (icon) {
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : icon.content, {}, 2, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "__tests__/tags/link-button.marko_2_icon_content#0:5/setup");
			$wi__input_icon && _scope($scope2_id, { _: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id) }, "__tests__/tags/link-button.marko", "3:4");
			return 0;
		} else {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/link-button.marko_1_input_content#0:3/setup");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/link-button.marko", "6:4");
			return 1;
		}
	}, $scope0_id, "#a/0", 1, 1, 1, 0, 0, ["__tests__/tags/link-button.marko_2*shell", "__tests__/tags/link-button.marko_1*shell"], $scope0_reason, 2);
	_html(`</a>${_el_mark($scope0_id, "#a/0")}`);
	_script($scope0_id, "__tests__/tags/link-button.marko_0_rest#6");
	_filled_guard($scope0_reason, 3) && $ui__input_icon && _patch_write($scope0_id, "PatchWrite:icon_content", icon?.content, 1);
	$fg__input_content && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/link-button.marko_1_input_content#0:3/setup", "input_content");
	_scope($scope0_id, {
		input_content: $wi__input_icon && ($ui__input_icon || _unfilled_if($scope0_reason, 1)) && input.content,
		icon_content: $wi__input_icon && ($ui__input_icon || _unfilled_if($scope0_reason, 3)) && icon?.content
	}, "__tests__/tags/link-button.marko", 0, {
		input_content: ["input.content"],
		icon_content: ["icon.content", "1:10"],
		"EventAttributes:#a/0": ["...rest", "2:7"]
	}) || $fg__input_content && $ui__input_icon && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1));
});

// tags/text-area.marko
const $template$1 = "<div><textarea></textarea><!></div>";
const $walks$1 = "D b%l";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko;D b%;<div><textarea></textarea><!></div>",
	"__tests__/tags/text-area.marko_1*shell": "__tests__/tags/text-area.marko_1*shell;D%b%;<div><!><!></div>",
	"__tests__/tags/text-area.marko_2*shell": "__tests__/tags/text-area.marko_2*shell;D ;<span> </span>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 3), $wi__input_actions__OR__input_error = _write_if($scope0_reason, 0), $ui__input_actions__OR__input_error = _unfilled_if($scope0_reason, 0), $fg__input_onKeyDown = _filled_guard($scope0_reason, 1), $ui__input_error = _unfilled_if($scope0_reason, 3), $ui__input_actions = _unfilled_if($scope0_reason, 2), $cg__input_actions = _client_guard($scope0_reason, 2), $fg__input_actions = _filled_guard($scope0_reason, 2), $fg__input_error = _filled_guard($scope0_reason, 3), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_error__closures = new Set();
	_html(`<div><textarea></textarea>${_el_mark($scope0_id, "#textarea/0")}`);
	_if(() => {
		if (input.actions || input.error) {
			const $scope1_id = _scope_id();
			_html("<div>");
			_if(() => {
				if (input.error) {
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 3)}</span>`);
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/tags/text-area.marko_2_input_error#0:6/subscribe", $cg__input_error);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope2_id, { _: $wi__input_actions__OR__input_error && _scope_with_id($scope1_id) }, "__tests__/tags/text-area.marko", "5:8"), $cg__input_error && "__tests__/tags/text-area.marko_2_input_error#0:6/subscribe", $wg__input_error);
					$wg__input_error || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "#text/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko_2*shell"], $scope0_reason, 3);
			_dynamic_tag($scope1_id, "#text/1", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_html("</div>");
			$cg__input_actions && _patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_actions#0:5/setup");
			$cg__input_error && _patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_error#0:6/setup");
			$wi__input_actions__OR__input_error && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/text-area.marko_1*shell"], $scope0_reason, 0);
	_html("</div>");
	_script($scope0_id, "__tests__/tags/text-area.marko_0_input_onKeyDown#4", 1, $fg__input_onKeyDown);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko_1_input_actions#0:5/setup", "input_actions");
	$fg__input_error && $cg__input_actions && _patch_render($scope0_id, "__tests__/tags/text-area.marko_1_input_error#0:6/setup", "input_error");
	(!$cg__input_actions || !$cg__input_error) && _patch_render($scope0_id, "__tests__/tags/text-area.marko_0_input_actions#5_input_error#6/setup", (($fg__input_actions ? " input_actions" : "") + ($fg__input_error ? " input_error" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_onKeyDown: input.onKeyDown,
		input_actions: $wi__input_error && ($ui__input_actions__OR__input_error || $ui__input_actions) && input.actions,
		input_error: _write_if($scope0_reason, 2) && ($ui__input_actions__OR__input_error || $ui__input_error) && input.error,
		"ClosureScopes:input_error/9": $wi__input_error && $ui__input_actions__OR__input_error && $input_error__closures
	}, "__tests__/tags/text-area.marko", 0, {
		input_onKeyDown: ["input.onKeyDown"],
		input_actions: ["input.actions"],
		input_error: ["input.error"]
	}) || ($fg__input_onKeyDown && _patch_write($scope0_id, "PatchMarkedWrite:input_onKeyDown", input.onKeyDown, !_server_guard($scope0_reason, 1)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 2)), $fg__input_error && $ui__input_actions && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 3)) && $cg__input_actions && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko_0_input_error#6/subscribers", "input_error"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)($walks$1)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_href = _updates_from($scope0_reason, 0), $wi__input_href = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_href__closures = new Set();
	let error = undefined;
	_set_scope_reason(130);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	text_area_default({
		error,
		actions: attrTag({ content: _content_resume("__tests__/template.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_href << 1 | $uf__input_href << 3 | $uf__input_href << 5 | $uf__input_href << 7 | $uf__input_href << 9);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			link_button_default({
				href: input.href,
				icon: attrTag({ content: _content_resume("__tests__/template.marko_2*content", () => {
					_scope_reason();
					const $scope2_id = _scope_id();
					_html("<i>x</i>");
				}, $scope1_id) })
			});
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_href#0:4/subscribe");
			_subscribe($wi__input_href && $input_href__closures, _scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": $wi__input_href && _existing_scope($childScope)
			}, "__tests__/template.marko", "3:4"), "__tests__/template.marko_1_input_href#0:4/subscribe", 0);
			_write_guard($scope0_reason, 0) && _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_error#5/fill", error);
	_scope($scope0_id, {
		input_href: input.href,
		error,
		"ClosureScopes:input_href/6": $wi__input_href && $input_href__closures,
		"#childScope/0": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		input_href: ["input.href"],
		error: "1:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_href", input.href, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_href#4/subscribers", "input_href");
}, 1);
