// tags/price.marko
const $setup$2 = [[]];
_shells({ b: "b;D ;<b> </b>" });
var price_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "a", input.cents, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	const $return = input.cents > 1e3 ? "expensive" : "cheap";
	_scope($scope0_id, {});
	return $return;
});

// tags/rows.marko
const $template = "<button>Next</button><!><!><!>";
const $walks = " b%b%c";
const $setup$1 = [[], ["c0"]];
_shells({
	c: "c !c0; b%b%;<button>Next</button><!><!><!>",
	c3: "c3;b%;<!><!><!>"
});
var rows_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_rows = _server_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2), $fg__input_rows2 = _filled_guard($scope0_reason, 1), $cg__input_rows = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let pick = 0;
	_html(`<button>Next</button>${_el_mark($scope0_id, "a")}`);
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 1);
		$fg__input_rows && _unfilled_if($scope0_reason, 2) && _patch_write($scope1_id, "xc", row, !$sg__input_rows);
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.content, { row }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 2);
		_patch_render($scope1_id, "c5", ((_filled_guard($scope0_reason, 2) ? " ^g" : "") + ($fg__input_rows ? " c" : "")).slice(1), $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {
			c: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && row,
			_: _scope_with_id($scope0_id)
		});
	}, "id", $scope0_id, "b", 1, 1, 1, 0, 0, "c3", $scope0_reason, 1);
	_dynamic_tag($scope0_id, "c", _client_renders($scope0_reason, 0) ? 0 : input.content, { row: input.rows[pick % input.rows.length] }, 8);
	_script($scope0_id, "c0");
	$fg__input_content && $cg__input_rows && _patch_render($scope0_id, "c4", "g");
	(!$cg__input_rows || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "c2", (($fg__input_rows2 ? " f" : "") + ($fg__input_content ? " g" : "")).slice(1));
	_patch_let($scope0_id, "c1", pick);
	_scope($scope0_id, {
		f: input.rows,
		g: input.content,
		h: pick
	}) || ($fg__input_rows2 && _patch_write($scope0_id, "xf", input.rows, !$sg__input_rows), $fg__input_content && _patch_write($scope0_id, "xg", input.content, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a1: [[
		[],
		[],
		["a>", $setup$2]
	]],
	a: [$setup, `;${((_w0) => `/${_w0}&b`)($walks)};${((_w0) => `${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_list = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_list << 1 | $uf__input_list << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 1);
	rows_default({
		rows: input.list,
		content: _content_resume("a1", ({ row }) => {
			_scope_reason();
			const $scope1_id = _scope_id();
			const $unfilled = _unfilled_if();
			const $childScope = _peek_scope_id($scope1_id, "a", 0, $unfilled);
			let label = price_default({ cents: row.cents });
			$unfilled && _var($scope1_id, "b", $childScope, "a0");
			_patch_child_end();
			_html(` <em>${_text_mark($scope1_id, "c", label, 1, 4, 0)}</em>`);
			_scope($scope1_id, { a: _existing_scope($childScope) });
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope2) });
}, 1);
