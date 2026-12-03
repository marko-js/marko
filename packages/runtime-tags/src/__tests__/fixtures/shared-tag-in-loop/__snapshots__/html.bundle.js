// tags/counter.marko
var counter_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("b1", () => {
		const $scope1_id = _scope_id();
		let count = 0;
		const $return = count;
		_scope($scope1_id, { U: _resume_scoped(function(next) {
			count = next;
		}, "b0", $scope1_id) || void 0 });
		_resume_branch($scope1_id);
		return $return;
	});
	let count = _shared_return($shared);
	_shared_var($scope0_id, "d", $shared, "b2");
	_shared_scope($scope0_id, "c", $shared);
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b3");
	_scope($scope0_id, { e: count });
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let rows = [
		1,
		2,
		3
	];
	_for_of(rows, (row) => {
		const $scope1_id = _scope_id();
		_html(`<div${_attr_class(`row-${row}`)}>`);
		counter_default({});
		_html(`</div>${_el_mark($scope1_id, "a")}`);
		_scope($scope1_id, {});
	}, 0, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button class=remove>remove</button>${_el_mark($scope0_id, "b")}<button class=add>add</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { d: rows });
}, 1);
