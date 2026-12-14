// tags/user-label.marko
const $template = "<p> </p><button>log</button>";
const $walks = "D l b";
const $setup$1 = [[], ["b1"]];
_shells({ b: "b !b1;D l ;<p> </p><button>log</button>" });
var user_label_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<p>${_text_mark($scope0_id, "a", input.show ? $global$1.user : "hidden", 1, (2 | _updates_from($scope0_reason, 0)) << 1, 0)}</p><button>log</button>${_el_mark($scope0_id, "b")}`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "b1");
	_scope($scope0_id, { e: input.show }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.show, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&`)($walks, $walks)};${((_w0, _w1) => `<button>toggle</button>${_w0}${_w1}`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	user_label_default({ show });
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	user_label_default({ show: input.show });
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", show);
	_scope($scope0_id, {
		g: show,
		b: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
