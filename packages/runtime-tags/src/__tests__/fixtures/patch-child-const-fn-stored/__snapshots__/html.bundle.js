// tags/card.marko
const $template = "<output></output><button>toggle</button>";
const $walks = " b b";
const $setup$1 = [[], ["b1"]];
_shells({ b: "b !b1; b ;<output></output><button>toggle</button>" });
function $g() {
	return "-";
}
_resume("b0", $g);
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	const g = input.fn;
	_html(`<output></output>${_el_mark($scope0_id, "a")}<button>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b1");
	_script($scope0_id, "b2");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b3", $fg__input_fn && "e");
	_patch_let($scope0_id, "b4", open);
	_scope($scope0_id, {
		e: input.fn,
		f: open,
		h: g
	}) || $fg__input_fn && _patch_write($scope0_id, "xe", input.fn, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&`)($walks)};${$template}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0));
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	card_default({ fn: _bind_resume(function() {
		return "f:" + input.label;
	}, "a0", $scope0_id) });
	_patch_child_end();
	_scope($scope0_id, {
		d: input.label,
		a: _existing_scope($childScope)
	});
}, 1);
