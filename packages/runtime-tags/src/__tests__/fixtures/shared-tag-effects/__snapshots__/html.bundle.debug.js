// tags/ticker.marko
var ticker_default = _template("__tests__/tags/ticker.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/ticker.marko_0_n#3/var", () => {
		const $scope1_id = _scope_id();
		let n = 0;
		const $return = n;
		_script($scope1_id, "__tests__/tags/ticker.marko_1", 0);
		_scope($scope1_id, {}, "__tests__/tags/ticker.marko", "1:2");
		_resume_branch($scope1_id);
		return $return;
	});
	let n = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/2", $shared);
	_shared_scope($scope0_id, "#shared/1", $shared);
	_html(`<b>${_text_mark($scope0_id, "#text/0", n)}</b>`);
	_scope($scope0_id, {}, "__tests__/tags/ticker.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	ticker_default({});
	_await($scope0_id, "#text/1", resolveAfter(0, 1), () => {
		const $scope1_id = _scope_id();
		_html("late");
	}, 0);
	ticker_default({});
}, 1);
