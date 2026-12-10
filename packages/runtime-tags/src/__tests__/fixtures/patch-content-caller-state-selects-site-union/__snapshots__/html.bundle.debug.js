// tags/wrap.marko
const $template$2 = "<!><!><!><!>";
const $walks$2 = "b%b%c";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%b%;<!><!><!><!>",
	"__tests__/tags/wrap.marko_1*shell": "__tests__/tags/wrap.marko_1*shell;D%;<section><!></section>",
	"__tests__/tags/wrap.marko_2*shell": "__tests__/tags/wrap.marko_2*shell;D%;<article><!></article>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_body = _write_guard($scope0_reason, 4), $cg__input_body = _client_guard($scope0_reason, 4), $wi__input_body = _write_if($scope0_reason, 4), $ui__input_open__OR__input_other = _unfilled_if($scope0_reason, 1), $fg__input_body = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_html("<section>");
			_dynamic_tag($scope1_id, "#text/0", input.body, {}, 2, 0, 0, $wg__input_body, $scope0_reason, 4);
			_html("</section>");
			$cg__input_body && _patch_render($scope1_id, "__tests__/tags/wrap.marko_1_input_body#0:5/setup");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: $wi__input_body && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/tags/wrap.marko_1*shell"], $scope0_reason, 3);
	_if(() => {
		if (input.other) {
			const $scope2_id = _scope_id();
			_html("<article>");
			_dynamic_tag($scope2_id, "#text/0", input.body, {}, 10, 0, 0, $wg__input_body, $scope0_reason, 4);
			_html("</article>");
			$cg__input_body && _patch_render($scope2_id, "__tests__/tags/wrap.marko_2_input_body#0:5/setup");
			_write_if($scope0_reason, 2) && _scope($scope2_id, { _: $wi__input_body && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["__tests__/tags/wrap.marko_2*shell"], $scope0_reason, 5);
	$fg__input_body && _client_guard($scope0_reason, 3) && _patch_render($scope0_id, "__tests__/tags/wrap.marko_1_input_body#0:5/setup", "input_body");
	$fg__input_body && _client_guard($scope0_reason, 5) && _patch_render($scope0_id, "__tests__/tags/wrap.marko_2_input_body#0:5/setup", "input_body");
	_scope($scope0_id, { input_body: _write_if($scope0_reason, 1) && ($ui__input_open__OR__input_other || _unfilled_if($scope0_reason, 4)) && input.body }, "__tests__/tags/wrap.marko", 0, { input_body: ["input.body"] }) || $fg__input_body && $ui__input_open__OR__input_other && _patch_write($scope0_id, "PatchMarkedWrite:input_body", input.body, !_server_guard($scope0_reason, 4));
});

// tags/text-area.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($walks$2);
const $setup$1 = [
	[],
	[],
	["#childScope/1>", $setup$2]
];
_shells({
	"__tests__/tags/text-area.marko_1*content": "__tests__/tags/text-area.marko_1*content;b%;<!><!><!>",
	"__tests__/tags/text-area.marko": [$setup$1, `;${((_w0) => `D l/${_w0}&b`)($walks$2)};${((_w0) => `<span> </span>${_w0}<!>`)($template$2)}`]
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_actions = _client_guard($scope0_reason, 4), $wg__input_actions = _write_guard($scope0_reason, 4), $wi__input_error__OR__input_x__OR__input_actions = _write_if($scope0_reason, 1), $uf__input_error = _updates_from($scope0_reason, 2), $uf__input_x = _updates_from($scope0_reason, 3), $ui__input_error__OR__input_x = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_actions__closures = new Set();
	_html(`<span>${_text_mark($scope0_id, "#text/0", input.error, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</span>`);
	_set_scope_reason($uf__input_error << 1 | _updates_from($scope0_reason, 0) << 3 | $uf__input_x << 5 | $uf__input_error << 7 | $uf__input_x << 11);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 1);
	wrap_default({
		open: input.error,
		other: input.x,
		body: attrTag({ content: _content_resume("__tests__/tags/text-area.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 4);
			$cg__input_actions && _patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_actions#0:6/subscribe");
			$wi__input_error__OR__input_x__OR__input_actions && _subscribe(_unfilled_if($scope0_reason, 4) && $input_actions__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "3:4"), $cg__input_actions && "__tests__/tags/text-area.marko_1_input_actions#0:6/subscribe", $wg__input_actions);
			$wg__input_actions || $wi__input_error__OR__input_x__OR__input_actions && _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_scope($scope0_id, {
		input_actions: _write_if($scope0_reason, 0) && ($ui__input_error__OR__input_x || _unfilled_if($scope0_reason, 4)) && input.actions,
		"ClosureScopes:input_actions/7": _write_if($scope0_reason, 4) && $input_actions__closures,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/tags/text-area.marko", 0, { input_actions: ["input.actions"] }) || _filled_guard($scope0_reason, 4) && $ui__input_error__OR__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 4)) && _client_guard($scope0_reason, 0) && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko_0_input_actions#6/subscribers", "input_actions");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)($walks$1)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 1), $wg__input_title = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	let error = undefined;
	_set_scope_reason(62 | _updates_from($scope0_reason, 0) << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	text_area_default({
		error,
		x: input.x,
		actions: attrTag({ content: _content_resume("__tests__/template.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`<em>send ${_text_mark($scope1_id, "#text/0", input.title, $wg__input_title * 2, $scope0_reason, 1)}</em>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_title#0:5/subscribe", $cg__input_title);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), $cg__input_title && "__tests__/template.marko_1_input_title#0:5/subscribe", $wg__input_title);
			$wg__input_title || _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_error#6/fill", error);
	_scope($scope0_id, {
		input_title: input.title,
		error,
		"ClosureScopes:input_title/7": _write_if($scope0_reason, 1) && $input_title__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		error: "1:6"
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_title#5/subscribers", "input_title");
}, 1);
