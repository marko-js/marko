// tags/panel.marko
const $Box_content__walks = " D l%c";
const $Box_content__template = "<button class=inc> </button><!><!>";
const $template$1 = "<button class=rename>rename</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/panel.marko/effect#0"]];
_shells({
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko !__tests__/tags/panel.marko/effect#0; b%;<button class=rename>rename</button><!><!>",
	"__tests__/tags/panel.marko/shell#6": `__tests__/tags/panel.marko/shell#6 __tests__/tags/panel.marko/setup/q#7!>#childScope/0>__tests__/tags/panel.marko/effect#2;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Box_content__walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Box_content__template)}`
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $q__closures = new Set();
	let q = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "#button/0")}`);
	const Box = { content: _content("__tests__/tags/panel.marko/content#1", ({ v }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__v = _write_guard($scope1_reason, 0);
		let n = 0;
		_html(`<button class=inc>${_text_mark($scope1_id, "#text/1", v + n)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_if(() => {
			if (v) {
				const $scope2_id = _scope_id();
				_html(`<i>${_text_mark($scope2_id, "#text/0", q)}</i>`);
				_subscribe($q__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/panel.marko", "6:4"), "__tests__/tags/panel.marko/subscribe/q#3");
				return 0;
			}
		}, $scope1_id, "#text/2", $wg__v, $wg__v, 0, 0, 1);
		_script($scope1_id, "__tests__/tags/panel.marko/effect#2");
		_patch_let($scope1_id, "__tests__/tags/panel.marko/fill/n#5", n);
		_scope($scope1_id, {
			v,
			n,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/panel.marko", "3:2", {
			v: "3:15",
			n: "4:8"
		});
	}, $scope0_id) };
	_for_of(input.rows, (row) => {
		const $scope3_id = _scope_id();
		_set_scope_reason(2);
		const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0, 0, $scope0_id);
		Box.content({ v: q });
		_patch_child_end($childScope, $scope0_id);
		_scope($scope3_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/tags/panel.marko", "10:2");
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/tags/panel.marko/shell#6", $scope0_reason, 0);
	_script($scope0_id, "__tests__/tags/panel.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/panel.marko/fill/q#4", q);
	_scope($scope0_id, {
		q,
		"ClosureScopes:q/6": $q__closures
	}, "__tests__/tags/panel.marko", 0, { q: "1:6" });
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&b`)($walks$1)};${((_w0) => `${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({ rows: input.rows });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
