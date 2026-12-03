// tags/journal.marko
var journal_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("b2", () => {
		const $scope1_id = _scope_id();
		let items = [];
		const $return = _resume_scoped(function(item) {
			items = [...items, item];
		}, "b0", $scope1_id);
		_script($scope1_id, "b1", 0);
		_scope($scope1_id, { a: items });
		_resume_branch($scope1_id);
		return $return;
	});
	let add = _shared_return($shared);
	_shared_var($scope0_id, "b", $shared, "b3");
	_shared_scope($scope0_id, "a", $shared);
	const $return2 = add;
	_scope($scope0_id, {});
	return $return2;
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id();
	let add = journal_default({});
	_var($scope0_id, "b", $childScope, "a0");
	const $childScope2 = _peek_scope_id();
	let addMore = journal_default({});
	_var($scope0_id, "d", $childScope2, "a1");
	_html(`<button class=a>a</button>${_el_mark($scope0_id, "e")}<button class=b>b</button>${_el_mark($scope0_id, "f")}`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		g: add,
		h: addMore,
		a: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
