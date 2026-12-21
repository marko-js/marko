// tags/pick.marko
const $template = "<button>pick</button>";
const $setup$1 = [[]];
_shells({ b: "b; ;<button>pick</button>" });
var pick_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onPick = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<button>pick</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0", 1, $fg__input_onPick);
	_scope($scope0_id, { d: input.onPick }) || $fg__input_onPick && _patch_write($scope0_id, "xd", input.onPick, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D l/${_w0}&`)(" b")};${((_w0) => `<output> </output>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<output>${_text_mark($scope0_id, "a", n)}</output>`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	pick_default({ onPick: input.mode === "a" ? _bind_resume(() => {
		n += 1;
	}, "a0", $scope0_id) : _bind_resume(() => {
		n += 10;
	}, "a1", $scope0_id) });
	_patch_child_end();
	_patch_let($scope0_id, "a2", n);
	_scope($scope0_id, {
		f: n,
		b: _existing_scope($childScope)
	});
}, 1);
