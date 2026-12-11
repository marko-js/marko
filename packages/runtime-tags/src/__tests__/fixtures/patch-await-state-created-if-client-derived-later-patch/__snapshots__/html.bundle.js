// template.marko
_shells({
	a3: "a3 a0;D%c%;<b><!>:<!></b>",
	a: "a !a4; b b b%;<button class=open>pend</button><button class=inc>inc</button><button class=settle>settle</button><!><!>",
	a2: [[[
		[
			"Pa",
			"a3",
			"1"
		],
		"a9",
		"a10"
	]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	let n = 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button class=inc>inc</button>${_el_mark($scope0_id, "b")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "c")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $if_content__v__closures = /* @__PURE__ */ new Set();
			const v = input.label + n;
			_await($scope1_id, "a", p, (x) => {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", v)}:${_text_mark($scope2_id, "b", x, 2)}</b>`);
				_subscribe($if_content__v__closures, _scope($scope2_id, {}), "a0");
			}, 1, 1, 0, 0, 0, 0, 1);
			_patch_render($scope1_id, "a1", _filled_guard($scope0_reason, 2) && "^i");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				p: $if_content__v__closures
			});
			return 0;
		}
	}, $scope0_id, "d", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	_script($scope0_id, "a4");
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a5", "i");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a6", p);
	_patch_let($scope0_id, "a7", resolve);
	_patch_let($scope0_id, "a8", n);
	_scope($scope0_id, {
		i: input.label,
		j: _write_if($scope0_reason, 1) && p,
		k: resolve,
		l: n
	}) || $fg__input_label && _patch_write($scope0_id, "xi", input.label, !_server_guard($scope0_reason, 2));
}, 1);
