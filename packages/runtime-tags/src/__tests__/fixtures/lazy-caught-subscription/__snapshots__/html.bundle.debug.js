// item.marko
var item_default = _template("__tests__/item.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", n)}</p>`);
		_await($scope1_id, "#text/1", Promise.reject(new Error("offline")), () => {
			const $scope3_id = _scope_id();
			_html("Online");
		}, 0);
		_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/item.marko", "3:2"), "__tests__/item.marko/subscribe/n#1");
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("Offline");
	}, 0, "__tests__/item.marko/content#2");
	_script($scope0_id, "__tests__/item.marko/effect#0");
	_scope($scope0_id, {
		n,
		"ClosureScopes:n/4": $n__closures
	}, "__tests__/item.marko", 0, { n: "1:6" });
});

// template.marko
const $Item_withLoadAssets = withLoadAssets(() => item_default, "__tests__/item.marko", flush, "ready:__tests__/item.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	$Item_withLoadAssets({});
}, 1);
