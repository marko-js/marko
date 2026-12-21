// template.marko
const $setup = [[["Pb", "a4"]], ["a0"]];
_shells({
	a4: "a4 a1;D ;<span> </span>",
	a: [$setup, "; b%;<button>set</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_n = _updates_from($scope0_reason, 0), $ui__input_n = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "a")}`);
	_await($scope0_id, "b", resolveAfter(input.n + $global$1.n, 1), (value) => {
		const $scope1_id = _scope_id();
		_filled_guard((2 | $uf__input_n) << 1, 0) && _patch_write($scope1_id, "xc", value, !_server_guard((2 | $uf__input_n) << 1, 0));
		_html(`<span>${_text_mark($scope1_id, "a", count + value)}</span>`);
		_patch_render($scope1_id, "a5", _filled_guard((2 | $uf__input_n) << 1, 0) && "c");
		_subscribe($count__closures, _scope($scope1_id, { c: value }), "a1");
	}, 1, 0, 1, (2 | $uf__input_n) << 1, 0);
	_fill_global_subscribe("a2", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a3", count);
	_scope($scope0_id, {
		e: ($ui__input_n || _unfilled_if()) && input.n,
		g: count,
		h: $count__closures
	}) || _filled_guard($scope0_reason, 0) && ($ui__input_n || _unfilled_if()) && _patch_write($scope0_id, "xe", input.n, !_server_guard($scope0_reason, 0));
}, 1);
