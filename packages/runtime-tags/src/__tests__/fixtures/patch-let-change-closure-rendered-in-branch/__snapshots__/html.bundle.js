// template.marko
_shells({
	a: "a !a5; bDb%c%l%;<button class=mode>mode</button><p>A <!> B <!></p><!><!>",
	a4: "a4 a7!a2;D l D ;<i> </i><button class=inc> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let mode = "a";
	let lastA = 0;
	let lastB = 0;
	const handler = _resume_scoped((n) => {
		lastA = n;
	}, "a0", $scope0_id);
	_html(`<button class=mode>mode</button>${_el_mark($scope0_id, "a")}<p>A ${_text_mark($scope0_id, "b", lastA, 2, 0, 0)} B ${_text_mark($scope0_id, "c", lastB, 2, 0, 0)}</p>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<i>${_text_mark($scope1_id, "a", typeof handler)}</i><button class=inc>${_text_mark($scope1_id, "c", count)}</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a2");
			const $countChange = handler || void 0;
			_patch_let($scope1_id, "a3", count, $countChange, 0, 0);
			_scope($scope1_id, {
				d: count,
				_: _scope_with_id($scope0_id),
				e: $countChange
			});
			return 0;
		}
	}, $scope0_id, "d", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a4"], $scope0_reason, 0);
	_script($scope0_id, "a5");
	_patch_let($scope0_id, "a6", mode);
	_scope($scope0_id, { k: _write_if($scope0_reason, 0) && handler });
}, 1);
