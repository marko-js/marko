// tags/text-area.marko
const $template$1 = "<div><!><!></div>";
const $walks$1 = "D%b%l";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko;D%b%;<div><!><!></div>",
	"__tests__/tags/text-area.marko/shell#0": "__tests__/tags/text-area.marko/shell#0;D l%;<span> </span><!><!>",
	"__tests__/tags/text-area.marko/shell#3": "__tests__/tags/text-area.marko/shell#3;b%;<!><!><!>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_error = _write_guard($scope0_reason, 3), $wg__input_actions = _write_guard($scope0_reason, 4), $cg__input_actions = _client_guard($scope0_reason, 4), $ui__input_error__OR__input_open = _unfilled_if($scope0_reason, 1), $fg__input_actions = _filled_guard($scope0_reason, 4), $cg__input_error = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 3)}</span>`);
			_dynamic_tag($scope1_id, "#text/1", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 4);
			$cg__input_error && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_error#1");
			$cg__input_actions && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_actions#2");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "2:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko/shell#0"], $scope0_reason, 3);
	_if(() => {
		if (input.open) {
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "#text/0", input.actions, {}, 10, 0, 0, $wg__input_actions, $scope0_reason, 4);
			$cg__input_actions && _patch_render($scope2_id, "__tests__/tags/text-area.marko/setup/input_actions#4");
			_write_if($scope0_reason, 2) && _scope($scope2_id, { _: _write_if($scope0_reason, 4) && _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "6:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["__tests__/tags/text-area.marko/shell#3"], $scope0_reason, 5);
	_html("</div>");
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_actions#2", "input_actions");
	$fg__input_actions && _client_guard($scope0_reason, 5) && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_actions#4", "input_actions");
	_scope($scope0_id, { input_actions: _write_if($scope0_reason, 1) && ($ui__input_error__OR__input_open || _unfilled_if($scope0_reason, 4)) && input.actions }, "__tests__/tags/text-area.marko", 0, { input_actions: ["input.actions"] }) || $fg__input_actions && $ui__input_error__OR__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 4));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)($walks$1)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_open = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let error = undefined;
	_set_scope_reason(154 | ($uf__input_open << 5 | $uf__input_open << 11));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	text_area_default({
		error,
		open: input.open,
		actions: attrTag({ content: _content_resume("__tests__/template.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html("<button>send</button>");
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/error#2", error);
	_scope($scope0_id, {
		error,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { error: "1:6" });
}, 1);
