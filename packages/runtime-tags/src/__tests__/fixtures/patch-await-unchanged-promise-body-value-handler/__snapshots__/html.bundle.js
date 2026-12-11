// template.marko
const p = Promise.resolve("v");
const $setup = [[[
	"Pa",
	"a2",
	"1"
]]];
_shells({
	a2: "a2 !a0; ;<button>log</button>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_n = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_n__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", p, (v) => {
		const $scope1_id = _scope_id();
		const twice = input.n * 2;
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "xd", twice, !_server_guard($scope0_reason, 0));
		_html(`<button>log</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a0");
		_patch_write($scope1_id, "wc", v, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", $cg__input_n);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope1_id, {
			c: v,
			d: twice
		}), $cg__input_n && "a1");
	}, 1, 0, 1, 0, 0, 0, 1);
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_n__closures });
}, 1);
