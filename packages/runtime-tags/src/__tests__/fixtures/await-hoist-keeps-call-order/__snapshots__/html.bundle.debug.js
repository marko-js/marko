// tags/show-await.marko
function mark(calls, value) {
	calls.push(value);
	return value;
}
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const calls = [];
		const { a: $a } = { a: 1 };
		const a = void 0 !== $a ? $a : mark(calls, x.name);
		_html(`<p>${_escape(mark(calls, "a"))}:${_text_mark($scope1_id, "#text/1", mark(calls, x.name), $wg__input_promise * 2)}:${_text_mark($scope1_id, "#text/2", a, $wg__input_promise * 2)}</p><pre>${_escape(calls.join())}</pre>`);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {
			calls,
			$a
		}, "__tests__/tags/show-await.marko", "6:2", {
			calls: "7:10",
			$a: 0
		});
	}, $wg__input_promise);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	show_await_default({ promise: p });
}, 1);
