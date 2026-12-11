// tags/shows-value.marko
const $template = "<button>set</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[[
	"Pb",
	"b4",
	"1"
]], ["b2"]];
_shells({
	b4: "b4 b1;D ;<span> </span>",
	b: [$setup$1, "; b%;<button>set</button><!><!>"]
});
var shows_value_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "a")}`);
	_await($scope0_id, "b", input.promise, (value) => {
		const $scope1_id = _scope_id(), $fg__input_promise = _filled_guard($scope0_reason, 0);
		$fg__input_promise && _patch_write($scope1_id, "xc", value, !_server_guard($scope0_reason, 0));
		_html(`<span>${_text_mark($scope1_id, "a", count + value)}</span>`);
		_patch_render($scope1_id, "b0", $fg__input_promise && "c");
		_subscribe($count__closures, _scope($scope1_id, { c: value }), "b1");
	}, 1, 0, 1, 0, $scope0_reason, 0, 1);
	_script($scope0_id, "b2");
	_patch_let($scope0_id, "b3", count);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 0) && count,
		g: $count__closures
	});
});

// template.marko
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D l/${_w0}&b`)($walks)};${((_w0) => `<p> </p>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	shows_value_default({ promise: resolveAfter(1, 1) });
	_patch_child_end();
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
