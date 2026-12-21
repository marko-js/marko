// item.marko
var item_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", n)}</p>`);
		_await($scope1_id, "b", Promise.reject(/* @__PURE__ */ new Error("offline")), () => {
			_scope_id();
			_html("Online");
		}, 0);
		_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1");
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("Offline");
	}, 0, "a2");
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		d: n,
		e: $n__closures
	});
});

// template.marko
const $Item_withLoadAssets = withLoadAssets(() => item_default, "a", flush, "_a");
var template_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	$Item_withLoadAssets({});
}, 1);
