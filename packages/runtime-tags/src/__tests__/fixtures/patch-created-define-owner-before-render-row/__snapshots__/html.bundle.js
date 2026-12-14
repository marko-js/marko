// tags/panel.marko
const $Box_content__walks = " D l%c";
const $Box_content__template = "<button class=inc> </button><!><!>";
const $template = "<button class=rename>rename</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[], ["b5"]];
_shells({
	b: "b !b5; b%;<button class=rename>rename</button><!><!>",
	b4: `b4 b7!>a>b2;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Box_content__walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Box_content__template)}`
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $q__closures = /* @__PURE__ */ new Set();
	let q = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "a")}`);
	const Box = { content: _content("b1", ({ v }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__v = _write_guard($scope1_reason, 0);
		let n = 0;
		_html(`<button class=inc>${_text_mark($scope1_id, "b", v + n)}</button>${_el_mark($scope1_id, "a")}`);
		_if(() => {
			if (v) {
				const $scope2_id = _scope_id();
				_html(`<i>${_text_mark($scope2_id, "a", q)}</i>`);
				_subscribe($q__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "b0");
				return 0;
			}
		}, $scope1_id, "c", $wg__v, $wg__v, 0, 0, 1);
		_script($scope1_id, "b2");
		_patch_let($scope1_id, "b3", n);
		_scope($scope1_id, {
			f: v,
			g: n,
			_: _scope_with_id($scope0_id)
		});
	}, $scope0_id) };
	_for_of(input.rows, (row) => {
		const $scope3_id = _scope_id();
		_set_scope_reason(2);
		const $childScope = _peek_scope_id($scope3_id, "a", 0, 0, $scope0_id);
		Box.content({ v: q });
		_patch_child_end($childScope, $scope0_id);
		_scope($scope3_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, 0, $scope0_id, "b", 1, 1, 1, 0, 0, "b4", $scope0_reason, 0);
	_script($scope0_id, "b5");
	_patch_let($scope0_id, "b6", q);
	_scope($scope0_id, {
		f: q,
		g: $q__closures
	});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&b`)($walks)};${((_w0) => `${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	panel_default({ rows: input.rows });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
