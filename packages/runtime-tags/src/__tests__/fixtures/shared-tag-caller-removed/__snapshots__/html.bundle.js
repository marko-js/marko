// tags/counter.marko
var counter_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("b2", () => {
		const $scope1_id = _scope_id();
		let count = 0;
		const $return = count;
		_script($scope1_id, "b1", 0);
		_scope($scope1_id, { U: _resume_scoped(function(next) {
			count = next;
		}, "b0", $scope1_id) || void 0 });
		_resume_branch($scope1_id);
		return $return;
	});
	let count = _shared_return($shared);
	_shared_var($scope0_id, "d", $shared, "b3");
	_shared_scope($scope0_id, "c", $shared);
	_html(`<button class=inc>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b4");
	_scope($scope0_id, { e: count });
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			counter_default({});
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	counter_default({});
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { d: show });
}, 1);
