// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $books__closures = new Set();
	let books = Promise.resolve("none");
	const $loadFn = _resume_scoped(function() {
		books = new Promise((resolve) => globalThis.settleLoad = resolve);
	}, "__tests__/template.marko_0/loadFn2", $scope0_id);
	let [load, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#6/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", pending ? "pending" : "idle")}</p><button>load</button>${_el_mark($scope0_id, "#button/1")}<button>cached</button>${_el_mark($scope0_id, "#button/2")}`);
	_try($scope0_id, "#text/3", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", books, (b) => {
			const $scope3_id = _scope_id();
			_html(`<span>${_text_mark($scope3_id, "#text/0", b)}</span>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "9:4");
		});
		_subscribe($books__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:2"), "__tests__/template.marko_1_books#0:4/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_load#7");
	_scope($scope0_id, {
		$loadFn,
		load,
		"ClosureScopes:books/9": $books__closures
	}, "__tests__/template.marko", 0, {
		$loadFn: 0,
		load: "2:10"
	});
}, 1);
