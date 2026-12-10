// tags/rows.marko
const $template$1 = "<ul></ul>";
const $setup$2 = [[]];
_shells({
	b: "b; ;<ul></ul>",
	b1: "b1;D%;<li><!></li>"
});
var rows_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_count = _unfilled_if($scope0_reason, 1), $fg__input_row = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<ul>");
	_for_until(input.count, 0, 1, (i) => {
		const $scope1_id = _scope_id();
		_html("<li>");
		_dynamic_tag($scope1_id, "a", input.row, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
		_html("</li>");
		_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "b0");
		_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b1", $scope0_reason, 1);
	_html(`</ul>${_el_mark($scope0_id, "a")}`);
	$fg__input_row && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "b0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_count || _unfilled_if($scope0_reason, 2)) && input.row }) || $fg__input_row && $ui__input_count && _patch_write($scope0_id, "xe", input.row, !_server_guard($scope0_reason, 2));
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c0: "c0;b%;<!><!><!>",
	c: "c;b%;<!><!><!>"
});
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_actions = _client_guard($scope0_reason, 2), $wg__input_actions = _write_guard($scope0_reason, 2), $wi__input_open__OR__input_actions = _write_if($scope0_reason, 0), $ui__input_open = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_actions__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.open ? "div" : "section", {}, 10, _content("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_dynamic_tag($scope1_id, "a", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 2);
		$cg__input_actions && _patch_render($scope1_id, "c1");
		$wi__input_open__OR__input_actions && _subscribe(_unfilled_if($scope0_reason, 2) && $input_actions__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_actions && "c1", $wg__input_actions);
		$wg__input_actions || $wi__input_open__OR__input_actions && _resume_branch($scope1_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_open || _unfilled_if($scope0_reason, 2)) && input.actions,
		f: _write_if($scope0_reason, 2) && $input_actions__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_open && _patch_write($scope0_id, "xe", input.actions, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "c2", "e");
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$2],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `/${_w0}&/${_w1}&D l`)(" b", "b%c")};${((_w0, _w1) => `${_w0}${_w1}<p> </p>`)($template$1, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	let count = 1;
	_set_scope_reason(10);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	rows_default({
		count,
		row: attrTag({ content: _content_resume("a1", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<button>row</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "a0");
			_scope($scope2_id, { _: _scope_with_id($scope0_id) });
		}, $scope0_id) })
	});
	_patch_child_end();
	_set_scope_reason(10);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	wrap_default({
		open: false,
		actions: attrTag({ content: _content_resume("a3", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", input.title, $wg__input_title)}</em>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a2");
			_subscribe($wi__input_title && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2", $wg__input_title);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "c", input.title, $wg__input_title, $scope0_reason, 0)}</p>`);
	_patch_let($scope0_id, "a5", count);
	_scope($scope0_id, {
		f: input.title,
		g: count,
		a: _existing_scope($childScope),
		h: $wi__input_title && $input_title__closures,
		b: _existing_scope($childScope2)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "f");
	$wg__input_title || _resume_branch($scope0_id);
}, 1);
