// tags/card.marko
const $template = "<output></output><pre></pre><button>toggle</button>";
const $walks = " b b b";
const $setup = [[], ["b1"]];
_shells({ b: "b !b1; b b ;<output></output><pre></pre><button>toggle</button>" });
function $g() {
	return "-";
}
_resume("b0", $g);
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	const g = input.fn;
	_html(`<output></output>${_el_mark($scope0_id, "a")}<pre></pre>${_el_mark($scope0_id, "b")}<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b1");
	_script($scope0_id, "b2");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b3", $fg__input_fn && "f");
	_patch_let($scope0_id, "b4", open);
	_scope($scope0_id, {
		f: input.fn,
		g: open,
		i: g
	}) || $fg__input_fn && _patch_write($scope0_id, "xf", input.fn, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	$fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			card_default({ fn: _bind_resume(function() {
				return "f:" + input.label;
			}, "a0", $scope1_id) });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", "e");
	_scope($scope0_id, { e: input.label });
}, 1);
