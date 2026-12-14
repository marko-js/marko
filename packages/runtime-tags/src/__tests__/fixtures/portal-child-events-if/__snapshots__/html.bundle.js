// tags/child.marko
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_portal_anchor();
	_script($scope0_id, "b1", 0);
	_scope($scope0_id, { c: input.onHit });
	_resume_branch($scope0_id);
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	let hits = 0;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id();
			child_default({ onHit: _resume_scoped(function() {
				hits++;
			}, "a0", $scope1_id) });
			_scope($scope1_id, { a: _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button id=hit>Hit</button><button id=toggle>Toggle</button>${_el_mark($scope0_id, "b")}<output>${_text_mark($scope0_id, "c", hits)}</output>`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		d: show,
		e: hits
	});
}, 1);
