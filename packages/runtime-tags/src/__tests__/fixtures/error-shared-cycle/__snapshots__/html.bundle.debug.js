// tags/recursive.marko
const $content = (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/recursive.marko_0_value#3/var", () => {
		const $scope1_id = _scope_id();
		$content({});
		const $return = 1;
		_scope($scope1_id, {}, "__tests__/tags/recursive.marko", "1:2");
		return $return;
	}, $scope0_id, "#shared/1");
	let value = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/2", $shared);
	_shared_scope($scope0_id, "#shared/1", $shared);
	_html(`<span>${_escape(value)}</span>`);
	_scope($scope0_id, {}, "__tests__/tags/recursive.marko", 0);
};
var recursive_default = _template("__tests__/tags/recursive.marko", $content);

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	recursive_default({});
}, 1);
