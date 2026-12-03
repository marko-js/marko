// tags/journal.marko
var journal_default = _template("__tests__/tags/journal.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/journal.marko_0_#shared#0/shared", () => {
		const $scope1_id = _scope_id();
		let items = [];
		const $return = _resume_scoped(function(item) {
			items = [...items, item];
		}, "__tests__/tags/journal.marko_1/_return", $scope1_id);
		_script($scope1_id, "__tests__/tags/journal.marko_1_items#0", 0);
		_scope($scope1_id, { items }, "__tests__/tags/journal.marko", "1:2", { items: "2:8" });
		_resume_branch($scope1_id);
		return $return;
	});
	let add = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/1", $shared, "__tests__/tags/journal.marko_0_add#2/var");
	_shared_scope($scope0_id, "#shared/0", $shared);
	const $return2 = add;
	_scope($scope0_id, {}, "__tests__/tags/journal.marko", 0);
	return $return2;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id();
	let add = journal_default({});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko_0_add#6/var");
	const $childScope2 = _peek_scope_id();
	let addMore = journal_default({});
	_var($scope0_id, "#scopeOffset/3", $childScope2, "__tests__/template.marko_0_addMore#7/var");
	_html(`<button class=a>a</button>${_el_mark($scope0_id, "#button/4")}<button class=b>b</button>${_el_mark($scope0_id, "#button/5")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		add,
		addMore,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		add: "1:10",
		addMore: "2:10"
	});
}, 1);
