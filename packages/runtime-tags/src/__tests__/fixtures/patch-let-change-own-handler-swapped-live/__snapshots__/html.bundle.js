// template.marko
_shells({
	a: "a;Db%l%bD ;<p>Last <!></p><!><span> </span>",
	a3: "a3 !a1; b D ;<button class=swap>swap</button><button class=inc> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let last = 0;
	_html(`<p>Last ${_text_mark($scope0_id, "a", last, 2, 0, 0)}</p>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let handler = _resume_scoped((next) => {
				last = next;
			}, "a0", $scope1_id);
			let count = 0;
			_html(`<button class=swap>swap</button>${_el_mark($scope1_id, "a")}<button class=inc>${_text_mark($scope1_id, "c", count)}</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a1");
			const $countChange = handler || void 0;
			_patch_let($scope1_id, "a2", count, $countChange, 0, 0);
			_patch_bind($scope1_id, "wf", $countChange, 0, 0);
			_scope($scope1_id, {
				e: count,
				_: _scope_with_id($scope0_id),
				f: $countChange
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	_html(`<span>${_text_mark($scope0_id, "c", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span>`);
	_scope($scope0_id, {});
}, 1);
