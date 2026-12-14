// tags/panel.marko
const $Box_content__walks = " D l%c";
const $Box_content__template = "<button class=inc> </button><!><!>";
const $template = "<button class=rename>rename</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[], ["b10"]];
_shells({
	b9: `b9 b6!>>a>b4;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Box_content__walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Box_content__template)}`,
	b: "b !b10; b%;<button class=rename>rename</button><!><!>",
	b8: [[[["Pa", "b9"]]], ";b%;<!><!><!>"]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $q__closures = /* @__PURE__ */ new Set();
	let q = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "a")}`);
	const Leaf = { content: _content("b0", ({ v }) => {
		const $scope5_id = _scope_id();
		_scope_reason();
		let n = 0;
		_html(`<button class=inc>${_text_mark($scope5_id, "b", v + n)}</button>${_el_mark($scope5_id, "a")}`);
		_script($scope5_id, "b1");
		_scope($scope5_id, {
			e: v,
			f: n
		});
	}, $scope0_id) };
	const Box = { content: _content("b3", ({ v }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $wg__v = _write_guard($scope2_reason, 0);
		let n = 0;
		_html(`<button class=inc>${_text_mark($scope2_id, "b", v + n)}</button>${_el_mark($scope2_id, "a")}`);
		_if(() => {
			if (v) {
				const $scope3_id = _scope_id();
				_set_scope_reason(2);
				const $childScope = _peek_scope_id($scope3_id, "a", 0);
				Leaf.content({ v: "r" + q });
				_patch_child_end();
				_subscribe($q__closures, _scope($scope3_id, {
					_: _scope_with_id($scope2_id),
					a: _existing_scope($childScope)
				}), "b2", 0);
				_resume_branch($scope3_id);
				return 0;
			}
		}, $scope2_id, "c", $wg__v, $wg__v, 0, 0, 1);
		_script($scope2_id, "b4");
		_patch_let($scope2_id, "b5", n);
		_scope($scope2_id, {
			f: v,
			g: n,
			_: _scope_with_id($scope0_id)
		});
	}, $scope0_id) };
	_if(() => {
		if (input.promise) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.promise, (value) => {
				const $scope4_id = _scope_id();
				_set_scope_reason(2);
				const $childScope2 = _peek_scope_id($scope4_id, "a", 1, 0, $scope0_id);
				Box.content({ v: q });
				_patch_child_end($childScope2, $scope0_id);
				_subscribe($q__closures, _scope($scope4_id, {
					a: _existing_scope($childScope2),
					Ch: 1
				}), "b6", 0);
				_resume_branch($scope4_id);
			}, 1, 0, 0, 0, $scope0_reason, 0);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b7");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b8"], $scope0_reason, 0);
	_script($scope0_id, "b10");
	_patch_let($scope0_id, "b11", q);
	_scope($scope0_id, {
		f: q,
		h: $q__closures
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
	panel_default({ promise: input.promise });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
