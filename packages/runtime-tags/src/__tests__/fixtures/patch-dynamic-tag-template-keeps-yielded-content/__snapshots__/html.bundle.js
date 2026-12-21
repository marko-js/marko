// tags/keep.marko
_shells({ b: "b !b0; b%;<button>toggle</button><!><!>" });
var keep_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	_write_guard($scope0_reason, 0);
	const $fg__input_items = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_items && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.items,
		f: open
	}) || $fg__input_items && _patch_write($scope0_id, "xe", input.items, !_server_guard($scope0_reason, 0));
});

// tags/plain.marko
_shells({ d: "d,<p>plain</p>" });
var plain_default = _template("d", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p>plain</p>");
});

// tags/panel.marko
const $template = "<!><!><!>";
function* yields(...items) {
	yield* items;
}
const $setup$1 = [[]];
_shells({
	c7: "c7; ; ",
	c2: [[[">a>", ["Pb", "c7"]]]],
	c0: "c0",
	c: "c;b%;<!><!><!>"
});
var panel_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 3), $wg__input_title = _write_guard($scope0_reason, 3), $ui__input_keep = _unfilled_if($scope0_reason, 5), $wi__input_keep = _write_if($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_title__closures = /* @__PURE__ */ new Set();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const Title = { content: _content_resume("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<i>${_text_mark($scope1_id, "a", input.title, $wg__input_title, $scope0_reason, 3)}</i>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "c1", $cg__input_title);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_title__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_title && "c1", $wg__input_title);
		$wg__input_title || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.title) && _patch_subscribers($scope0_id, "c5", "d"), { d: input.title })]) };
	const Body = { content: _content_resume("c2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html("<b>");
		const $childScope = _peek_scope_id($scope2_id, "a", 0, 0, $scope0_id);
		Title.content({});
		_patch_child_end($childScope, $scope0_id);
		_await($scope2_id, "b", input.note, (note) => {
			const $scope3_id = _scope_id();
			_html(_text_mark($scope3_id, "a", note, _write_guard($scope0_reason, 4), $scope0_reason, 4));
			_scope($scope3_id, {});
		}, 1, 0, 0, $scope0_reason, 4);
		_html("</b>");
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "c3", 1);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, {
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		}), _client_guard($scope0_reason, 4) && "c3", 0);
		_resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.title) && _patch_subscribers($scope0_id, "c5", "d"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xe", input.note) && _patch_subscribers($scope0_id, "c6", "e")), {
		e: input.note,
		d: input.title
	})]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 5) ? 0 : input.keep ? keep_default : plain_default, { items: yields(Body, Title) }, 9, 0, 0, _write_guard($scope0_reason, 5), $scope0_reason, 5);
	$ui__input_keep && _patch_write($scope0_id, "wg", Title, 1);
	$ui__input_keep && _patch_write($scope0_id, "wh", Body, 1);
	_client_guard($scope0_reason, 5) && _patch_render($scope0_id, "c4");
	_scope($scope0_id, {
		d: $wi__input_keep && ($ui__input_keep || _unfilled_if($scope0_reason, 3)) && input.title,
		e: $wi__input_keep && ($ui__input_keep || _unfilled_if($scope0_reason, 4)) && input.note,
		g: $ui__input_keep && Title,
		h: $ui__input_keep && Body,
		j: _write_if($scope0_reason, 3) && $input_title__closures,
		k: _write_if($scope0_reason, 4) && $input_note__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_keep && _patch_write($scope0_id, "xd", input.title, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "c5", "d"), _filled_guard($scope0_reason, 4) && $ui__input_keep && _patch_write($scope0_id, "xe", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "c6", "e"));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_keep__OR__input_note = _updates_from($scope0_reason, 0), $uf__input_keep = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_keep << 1 | $uf__input_keep__OR__input_note << 3 | $uf__input_keep__OR__input_note << 5 | _updates_from($scope0_reason, 2) << 9 | $uf__input_keep << 11);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	panel_default({
		keep: input.keep,
		title: "Note",
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
