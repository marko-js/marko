// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let $rendered;
	let n = 0;
	_for_of(["ab", "cde"], (_, i) => {
		const $scope1_id = _scope_id();
		$rendered = 1;
		_html(`<div>${_escape(_)}:${_text_mark($scope1_id, "c", n, 2)}</div>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a0");
		_scope($scope1_id, {
			f: _?.length,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 0, 0, 0, 1);
	_scope($scope0_id, { b: $rendered && n });
	_resume_branch($scope0_id);
}, 1);
