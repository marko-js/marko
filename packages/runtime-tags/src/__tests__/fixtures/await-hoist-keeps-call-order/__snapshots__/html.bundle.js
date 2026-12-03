// tags/show-await.marko
function mark(calls, value) {
	calls.push(value);
	return value;
}
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const calls = [];
		const { a: $a } = { a: 1 };
		const a = void 0 !== $a ? $a : mark(calls, x.name);
		_html(`<p>${_escape(mark(calls, "a"))}:${_text_mark($scope1_id, "b", mark(calls, x.name), $wg__input_promise * 2)}:${_text_mark($scope1_id, "c", a, $wg__input_promise * 2)}</p><pre>${_escape(calls.join())}</pre>`);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {
			h: calls,
			k: $a
		});
	}, $wg__input_promise);
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	let p = input.promise;
	show_await_default({ promise: p });
}, 1);
