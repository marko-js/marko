// tags/icon.marko
const $template$3 = "<i> </i>";
const $walks$3 = " D l";
const $setup$3 = [[], ["__tests__/tags/icon.marko/effect#0"]];
_shells({ "__tests__/tags/icon.marko": "__tests__/tags/icon.marko !__tests__/tags/icon.marko/effect#0; D ;<i> </i>" });
var icon_default = _template("__tests__/tags/icon.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let on = false;
	_html(`<i>${_text_mark($scope0_id, "#text/1", on ? "+" : "-")}</i>${_el_mark($scope0_id, "#i/0")}`);
	_script($scope0_id, "__tests__/tags/icon.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/icon.marko/fill/on#1", on);
	_scope($scope0_id, { on }, "__tests__/tags/icon.marko", 0, { on: "1:6" });
});

// tags/icon-button.marko
const $template$2 = "<button><!></button>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/icon-button.marko": "__tests__/tags/icon-button.marko;D%;<button><!></button>" });
var icon_button_default = _template("__tests__/tags/icon-button.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<button>");
	_dynamic_tag($scope0_id, "#text/0", input.icon, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</button>");
	_scope($scope0_id, {}, "__tests__/tags/icon-button.marko", 0);
});

// tags/text-area.marko
const $template$1 = "<div><textarea></textarea><!></div>";
const $walks$1 = "D b%l";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko;D b%;<div><textarea></textarea><!></div>",
	"__tests__/tags/text-area.marko/shell#3": "__tests__/tags/text-area.marko/shell#3;D%b%;<div><!><!></div>",
	"__tests__/tags/text-area.marko/shell#6": "__tests__/tags/text-area.marko/shell#6;D ;<span> </span>"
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
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/tags/text-area.marko/subscribe/input_error#1", $cg__input_error);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope2_id, { _: $wi__input_actions__OR__input_error && _scope_with_id($scope1_id) }, "__tests__/tags/text-area.marko", "5:8"), $cg__input_error && "__tests__/tags/text-area.marko/subscribe/input_error#1", $wg__input_error);
					$wg__input_error || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "#text/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko/shell#6"], $scope0_reason, 3);
			_dynamic_tag($scope1_id, "#text/1", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_html("</div>");
			$cg__input_actions && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_actions#4");
			$cg__input_error && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_error#5");
			$wi__input_actions__OR__input_error && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/text-area.marko/shell#3"], $scope0_reason, 0);
	_html("</div>");
	_script($scope0_id, "__tests__/tags/text-area.marko/effect/input_onKeyDown#0", 1, $fg__input_onKeyDown);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_actions#4", "input_actions");
	$fg__input_error && $cg__input_actions && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_error#5", "input_error");
	(!$cg__input_actions || !$cg__input_error) && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_actions+input_error#2", (($fg__input_actions ? " input_actions" : "") + ($fg__input_error ? " input_error" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_onKeyDown: input.onKeyDown,
		input_actions: $wi__input_error && ($ui__input_actions__OR__input_error || $ui__input_actions) && input.actions,
		input_error: _write_if($scope0_reason, 2) && ($ui__input_actions__OR__input_error || $ui__input_error) && input.error,
		"ClosureScopes:input_error/9": $wi__input_error && $ui__input_actions__OR__input_error && $input_error__closures
	}, "__tests__/tags/text-area.marko", 0, {
		input_onKeyDown: ["input.onKeyDown"],
		input_actions: ["input.actions"],
		input_error: ["input.error"]
	}) || ($fg__input_onKeyDown && _patch_write($scope0_id, "PatchMarkedWrite:input_onKeyDown", input.onKeyDown, !_server_guard($scope0_reason, 1)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 2)), $fg__input_error && $ui__input_actions && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 3)) && $cg__input_actions && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko/subscribers/input_error#7", "input_error"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button><p> </p>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& bD l`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& bD l`)($walks$1)};${((_w0) => `${_w0}<button class=toggle>toggle</button><p> </p>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let error = undefined;
	_set_scope_reason(130);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 2);
	text_area_default({
		error,
		actions: attrTag({ content: _content_resume("__tests__/template.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(1, "#childScope/0");
			icon_button_default({ icon: attrTag({ content: _content("__tests__/template.marko/content#2", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_patch_child(0, "#childScope/0");
				icon_default({});
				_patch_child_end();
			}, $scope1_id) }) });
			_patch_child_end();
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}<p>${_text_mark($scope0_id, "#text/2", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/error#3", error);
	_scope($scope0_id, {
		error,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { error: "1:6" });
}, 1);
