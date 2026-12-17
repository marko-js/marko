// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $attempt__closures = new Set();
	let attempt = 1;
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "#text/0", attempt === 1 ? resolveAfter("body", 3) : Promise.reject(new Error("nope")), (value) => {
			const $scope4_id = _scope_id();
			_html(`<p>${_text_mark($scope4_id, "#text/0", value)}</p>`);
			_try($scope4_id, "#text/1", () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_await($scope5_id, "#text/0", resolveAfter("nested", 7), (nested) => {
					const $scope7_id = _scope_id();
					_html(`<i>${_escape(nested)}</i>`);
				}, 0);
			}, void 0, (err) => {
				const $scope6_reason = _scope_reason();
				const $scope6_id = _scope_id();
				_html(`nested ${_text_mark($scope6_id, "#text/0", err.message, _write_guard($scope6_reason, 0) * 2)}`);
				_write_if($scope6_reason, 0) && _scope($scope6_id, {}, "__tests__/template.marko", "15:8");
			}, 0, "__tests__/template.marko_6*content");
			_scope($scope4_id, {}, "__tests__/template.marko", "12:4");
		});
		_subscribe($attempt__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			"ClosureSignalIndex:attempt/2": 1
		}, "__tests__/template.marko", "4:2"), "__tests__/template.marko_2_attempt#0:1/subscribe", 0);
		_resume_branch($scope2_id);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<button>retry ${_text_mark($scope1_id, "#text/1", attempt, 2)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko_1");
		_subscribe($attempt__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4"), "__tests__/template.marko_1_attempt#0:1/subscribe");
	}, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, _write_guard($scope3_reason, 0))}</b>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {}, "__tests__/template.marko", "19:4");
	}, "__tests__/template.marko_1*content", "__tests__/template.marko_3*content");
	_scope($scope0_id, {
		attempt,
		"ClosureScopes:attempt/2": $attempt__closures
	}, "__tests__/template.marko", 0, { attempt: "3:6" });
	_resume_branch($scope0_id);
}, 1);
