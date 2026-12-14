// tags/rows.marko
const $template$2 = "<ul></ul>";
const $walks$2 = " b";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/rows.marko": "__tests__/tags/rows.marko; ;<ul></ul>",
	"__tests__/tags/rows.marko_1*shell": "__tests__/tags/rows.marko_1*shell;D%;<li><!></li>"
});
var rows_default = _template("__tests__/tags/rows.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_count = _unfilled_if($scope0_reason, 1), $fg__input_row = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<ul>");
	_for_until(input.count, 0, 1, (i) => {
		const $scope1_id = _scope_id();
		_html("<li>");
		_dynamic_tag($scope1_id, "#text/0", input.row, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
		_html("</li>");
		_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/tags/rows.marko_1_input_row#0:4/setup");
		_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/tags/rows.marko", "2:4");
	}, 0, $scope0_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/tags/rows.marko_1*shell", $scope0_reason, 1);
	_html(`</ul>${_el_mark($scope0_id, "#ul/0")}`);
	$fg__input_row && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/rows.marko_1_input_row#0:4/setup", "input_row");
	_scope($scope0_id, { input_row: _write_if($scope0_reason, 1) && ($ui__input_count || _unfilled_if($scope0_reason, 2)) && input.row }, "__tests__/tags/rows.marko", 0, { input_row: ["input.row"] }) || $fg__input_row && $ui__input_count && _patch_write($scope0_id, "PatchMarkedWrite:input_row", input.row, !_server_guard($scope0_reason, 2));
});

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/wrap.marko_1*content": "__tests__/tags/wrap.marko_1*content;b%;<!><!><!>",
	"__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_actions = _client_guard($scope0_reason, 2), $wg__input_actions = _write_guard($scope0_reason, 2), $wi__input_open__OR__input_actions = _write_if($scope0_reason, 0), $ui__input_open = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_actions__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.open ? "div" : "section", {}, 10, _content("__tests__/tags/wrap.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 2);
		$cg__input_actions && _patch_render($scope1_id, "__tests__/tags/wrap.marko_1_input_actions#0:4/subscribe");
		$wi__input_open__OR__input_actions && _subscribe(_unfilled_if($scope0_reason, 2) && $input_actions__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "1:4"), $cg__input_actions && "__tests__/tags/wrap.marko_1_input_actions#0:4/subscribe", $wg__input_actions);
		$wg__input_actions || $wi__input_open__OR__input_actions && _resume_branch($scope1_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_actions: _write_if($scope0_reason, 1) && ($ui__input_open || _unfilled_if($scope0_reason, 2)) && input.actions,
		"ClosureScopes:input_actions/5": _write_if($scope0_reason, 2) && $input_actions__closures
	}, "__tests__/tags/wrap.marko", 0, { input_actions: ["input.actions"] }) || _filled_guard($scope0_reason, 2) && $ui__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko_0_input_actions#4/subscribers", "input_actions");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<p> </p>`)($template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&D l`)(" b", "b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$2],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `/${_w0}&/${_w1}&D l`)(" b", "b%c")};${((_w0, _w1) => `${_w0}${_w1}<p> </p>`)($template$2, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	let count = 1;
	_set_scope_reason(10);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	rows_default({
		count,
		row: attrTag({ content: _content_resume("__tests__/template.marko_2*content", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<button>row</button>${_el_mark($scope2_id, "#button/0")}`);
			_script($scope2_id, "__tests__/template.marko_2");
			_scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4");
		}, $scope0_id) })
	});
	_patch_child_end();
	_set_scope_reason(10);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	wrap_default({
		open: count > 1,
		actions: attrTag({ content: _content_resume("__tests__/template.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "#text/0", input.title, $wg__input_title)}</em>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_title#0:5/subscribe");
			_subscribe($wi__input_title && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:4"), "__tests__/template.marko_1_input_title#0:5/subscribe", $wg__input_title);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/2", input.title, $wg__input_title, $scope0_reason, 0)}</p>`);
	_patch_let($scope0_id, "__tests__/template.marko_0_count#6/fill", count);
	_scope($scope0_id, {
		input_title: input.title,
		count,
		"#childScope/0": _existing_scope($childScope),
		"ClosureScopes:input_title/7": $wi__input_title && $input_title__closures,
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		count: "1:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_title#5/subscribers", "input_title");
	$wg__input_title || _resume_branch($scope0_id);
}, 1);
