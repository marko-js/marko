// tags/toasts.marko
var toasts_default = _template("__tests__/tags/toasts.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/toasts.marko_0_toast#2/var", () => {
		const $scope1_id = _scope_id();
		let list = [];
		_html("<output class=toasts>");
		_for_of(list, (text) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", text)}</p>`);
			_scope($scope2_id, {}, "__tests__/tags/toasts.marko", "4:6");
		}, 0, $scope1_id, "#output/0", 1, 1, 1, "</output>", 1);
		const $return = _resume_scoped(function(text) {
			list = [...list, text];
		}, "__tests__/tags/toasts.marko_1/_return", $scope1_id);
		_scope($scope1_id, { list }, "__tests__/tags/toasts.marko", "1:2", { list: "2:8" });
		return $return;
	}, $scope0_id, "#shared/0");
	let toast = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/1", $shared);
	_shared_scope($scope0_id, "#shared/0", $shared);
	const $return2 = toast;
	_scope($scope0_id, {}, "__tests__/tags/toasts.marko", 0);
	return $return2;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter(0, 3), () => {
			const $scope3_id = _scope_id();
			_html("done");
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading...");
	}, void 0, "__tests__/template.marko_2*content");
	_await($scope0_id, "#text/1", resolveAfter(0, 1), () => {
		const $scope4_id = _scope_id();
		const $childScope = _peek_scope_id();
		let toast = toasts_default({});
		_var($scope4_id, "#scopeOffset/1", $childScope, "__tests__/template.marko_4_toast#3/var");
		_html(`<button>a</button>${_el_mark($scope4_id, "#button/2")}`);
		_script($scope4_id, "__tests__/template.marko_4");
		_scope($scope4_id, {
			toast,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "6:2", { toast: "7:11" });
	});
	_await($scope0_id, "#text/2", resolveAfter(0, 2), () => {
		const $scope5_id = _scope_id();
		_html("late");
	}, 0);
}, 1);
