// tags/keep.marko
_shells({
	b: "b !;b%b%;<!><!><!><!>",
	b2: "b2 !b0; D%;<button><!></button>"
});
var keep_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let shown = null;
	_for_of(input.row, (row) => {
		const $scope1_id = _scope_id();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "xe", row?.onShow, !_server_guard($scope0_reason, 0));
		_html("<button>");
		_dynamic_tag($scope1_id, "b", _client_renders($scope0_reason, 0) ? 0 : row, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		_html(`</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "b0");
		_scope($scope1_id, {
			e: row?.onShow,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b2", $scope0_reason, 0);
	_if(() => {}, $scope0_id, "b");
	_patch_let($scope0_id, "b1", shown);
	_scope($scope0_id, { f: shown });
});

// tags/menu.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c3: "c3",
	c1: "c1",
	c: "c;b%;<!><!><!>"
});
var menu_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 1), $wg__input_note = _write_guard($scope0_reason, 1), $ui__input_as = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const Body = { content: _content_resume("c1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 1)}</b>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "c2", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "c2", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.note) && _patch_subscribers($scope0_id, "c5", "d"), { d: input.note })]) };
	let $row;
	forOf([Body], (body) => $row = attrTags($row, {
		onShow: _resume_locals(function() {
			return body;
		}, "c0", { i: body }),
		content: _content_resume("c3", () => {
			_scope_reason();
			_scope_id();
			_html("row");
		}, $scope0_id)
	}));
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.as, { row: $row }, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	$ui__input_as && _patch_write($scope0_id, "wf", Body, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "c4");
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && ($ui__input_as || _unfilled_if($scope0_reason, 1)) && input.note,
		f: $ui__input_as && Body,
		h: _write_if($scope0_reason, 1) && $input_note__closures
	}) || _filled_guard($scope0_reason, 1) && $ui__input_as && _patch_write($scope0_id, "xd", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "c5", "d");
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_note = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_note << 1 | $uf__input_note << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	menu_default({
		as: keep_default,
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
