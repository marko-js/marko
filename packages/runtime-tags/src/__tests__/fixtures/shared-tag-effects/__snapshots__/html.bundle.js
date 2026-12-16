// tags/ticker.marko
var ticker_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("b1", () => {
		const $scope1_id = _scope_id();
		const $return = 0;
		_script($scope1_id, "b0", 0);
		_scope($scope1_id, {});
		_resume_branch($scope1_id);
		return $return;
	});
	let n = _shared_return($shared);
	_shared_var($scope0_id, "c", $shared);
	_shared_scope($scope0_id, "b", $shared);
	_html(`<b>${_text_mark($scope0_id, "a", n)}</b>`);
	_scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	ticker_default({});
	_await($scope0_id, "b", resolveAfter(0, 1), () => {
		_scope_id();
		_html("late");
	}, 0);
	ticker_default({});
}, 1);
