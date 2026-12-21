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

// tags/plain.marko
_shells({
	d: "d;b%;<!><!><!>",
	d0: "d0;D%;<i><!></i>"
});
var plain_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.row, (row) => {
		const $scope1_id = _scope_id();
		_html("<i>");
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 0) ? 0 : row, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		_html("</i>");
		_write_if($scope0_reason, 0) && _scope($scope1_id, {});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "d0", $scope0_reason, 0);
	_scope($scope0_id, {});
});

// tags/menu.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c1: "c1",
	c: "c;b%;<!><!><!>"
});
var menu_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_wide__OR__input_item = _unfilled_if($scope0_reason, 0), $fg__input_wide = _filled_guard($scope0_reason, 1), $fg__input_item = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $row;
	forOf(input.item, (item) => $row = attrTags($row, {
		onShow: _resume_locals(function() {
			return item.content;
		}, "c0", { g: item }),
		content: _content_resume("c1", () => {
			_scope_reason();
			_scope_id();
			_html("row");
		}, $scope0_id)
	}));
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.wide ? keep_default : plain_default, { row: $row }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "c2", (($fg__input_wide ? " d" : "") + ($fg__input_item ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_wide__OR__input_item && input.wide,
		e: _write_if($scope0_reason, 1) && $ui__input_wide__OR__input_item && input.item
	}) || ($fg__input_wide && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.wide, !_server_guard($scope0_reason, 1)), $fg__input_item && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.item, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $uf__input_wide = _updates_from($scope0_reason, 1), $ui__input_wide = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	_set_scope_reason($uf__input_wide << 1 | $uf__input_wide << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	menu_default({
		wide: input.wide,
		item: attrTag({ content: _content_resume("a0", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 2)}</b>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "a1", $wg__input_note);
			$wg__input_note || _resume_branch($scope1_id);
		}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.note) && _patch_subscribers($scope0_id, "a2", "e"), { e: input.note })]) })
	});
	_patch_child_end();
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_wide || _unfilled_if($scope0_reason, 2)) && input.note,
		f: _write_if($scope0_reason, 2) && $input_note__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 2) && $ui__input_wide && _patch_write($scope0_id, "xe", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a2", "e");
}, 1);
