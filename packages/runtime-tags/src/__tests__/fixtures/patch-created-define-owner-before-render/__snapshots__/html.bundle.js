// tags/panel.marko
const $Tree_content__walks = " D l%c";
const $Tree_content__template = "<button class=inc> </button><!><!>";
const $template = "<button class=rename>rename</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[], ["b6"]];
_shells({
	b: "b !b6; b%;<button class=rename>rename</button><!><!>",
	b1: `b1 b0!>>a>b4;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Tree_content__template)}`,
	b2: `b2 b8!>a>b4;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Tree_content__template)}`
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $q__closures = /* @__PURE__ */ new Set();
	let q = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "a")}`);
	const Tree = { content: _content("b3", ({ v, d }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		let n = 0;
		_html(`<button class=inc>${_text_mark($scope1_id, "b", v + n)}</button>${_el_mark($scope1_id, "a")}`);
		_if(() => {
			if (d) {
				const $scope2_id = _scope_id();
				_set_scope_reason(2);
				const $childScope = _peek_scope_id($scope2_id, "a", 0, 0, $scope0_id);
				Tree.content({
					v: "r" + q,
					d: d - 1
				});
				_patch_child_end($childScope, $scope0_id);
				_subscribe($q__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), "b0", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "c", 1, 0, 1, 0, 0, ["b1"], $scope1_reason, 1);
		_script($scope1_id, "b4");
		_patch_let($scope1_id, "b5", n);
		_scope($scope1_id, {
			f: v,
			h: n,
			_: _scope_with_id($scope0_id)
		});
	}, $scope0_id) };
	_if(() => {
		if (input.error) {
			const $scope3_id = _scope_id();
			_set_scope_reason(2);
			const $childScope2 = _peek_scope_id($scope3_id, "a", 1, 0, $scope0_id);
			Tree.content({
				v: q,
				d: 2
			});
			_patch_child_end($childScope2, $scope0_id);
			_scope($scope3_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b2"], $scope0_reason, 0);
	_script($scope0_id, "b6");
	_patch_let($scope0_id, "b7", q);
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
	panel_default({ error: input.error });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
