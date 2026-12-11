// template.marko
const $setup = [[[
	"Pc",
	"a3",
	"1"
]], ["a1"]];
_shells({
	a3: "a3 a0 a4;D ;<span> </span>",
	a: [$setup, "; bD l%;<button>set</button><p> </p><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_await($scope0_id, "c", resolveAfter(1, 1), (value) => {
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "a", count + value)}</span>`);
		_patch_write($scope1_id, "wc", value, 1);
		_subscribe($count__closures, _scope($scope1_id, { c: value }), "a0");
	}, 1, 0, 1, 0, 0, 0, 1);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, { h: $count__closures });
}, 1);
