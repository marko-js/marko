// template.marko
_shells({
	a2: "a2;D%c%;<b><!>:<!></b>",
	a: "a !a3; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	a1: [[[["Pa", "a2"], "a6"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", p, (x) => {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", $global$1.label, 1, 4, 0)}:${_text_mark($scope2_id, "b", x, 2)}</b>`);
				_fill_global_subscribe("a0", $scope2_id);
				_scope($scope2_id, {});
			}, 1, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_script($scope0_id, "a3");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a4", p);
	_patch_let($scope0_id, "a5", resolve);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 1) && p,
		i: resolve
	});
}, 1);
